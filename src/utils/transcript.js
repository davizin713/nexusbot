const fs = require('fs');
const path = require('path');

const TRANSCRIPT_DIR = path.join(process.cwd(), 'transcripts');

if (!fs.existsSync(TRANSCRIPT_DIR)) {
  fs.mkdirSync(TRANSCRIPT_DIR, { recursive: true });
}

async function generateTranscript(channel, ticket) {
  const messages = await fetchAllMessages(channel);

  const html = buildHTML(channel, messages, ticket);
  const filename = `ticket-${ticket._id}.html`;
  const filepath = path.join(TRANSCRIPT_DIR, filename);

  fs.writeFileSync(filepath, html, 'utf-8');
  return filepath;
}

async function fetchAllMessages(channel) {
  const all = [];
  let lastId;

  while (true) {
    const options = { limit: 100 };
    if (lastId) options.before = lastId;

    const batch = await channel.messages.fetch(options);
    if (batch.size === 0) break;

    all.push(...batch.values());
    lastId = batch.last().id;

    if (batch.size < 100) break;
  }

  return all.reverse();
}

function buildHTML(channel, messages, ticket) {
  const rows = messages.map((msg) => {
    const time = msg.createdAt.toISOString();
    const author = escapeHtml(msg.author.tag);
    const content = escapeHtml(msg.content || '[embed or attachment]');

    return `
      <div class="msg">
        <span class="time">${time}</span>
        <span class="author">${author}</span>
        <span class="content">${content}</span>
      </div>`;
  });

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>Transcript - #${escapeHtml(channel.name)}</title>
<style>
  body { font-family: monospace; background: #1e1e1e; color: #ccc; padding: 1rem; }
  .msg { margin: 0.3rem 0; line-height: 1.5; }
  .time { color: #666; margin-right: 0.5rem; font-size: 0.85em; }
  .author { color: #7289da; font-weight: bold; margin-right: 0.5rem; }
  .content { color: #ddd; }
  h2 { color: #fff; border-bottom: 1px solid #333; padding-bottom: 0.5rem; }
</style>
</head>
<body>
<h2>Transcript - #${escapeHtml(channel.name)}</h2>
<p>Ticket by &lt;${ticket.userId}&gt; | Topic: ${escapeHtml(ticket.topic || 'N/A')}</p>
<hr>
${rows.join('\n')}
</body>
</html>`;
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

module.exports = { generateTranscript };
