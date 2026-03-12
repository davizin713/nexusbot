const { createCanvas, loadImage } = require('canvas');
const { xpForLevel, getTotalXpForLevel } = require('../services/levelService');

async function generateRankCard(user, profile, rank) {
  const canvas = createCanvas(934, 282);
  const ctx = canvas.getContext('2d');

  // Fundo escuro com gradiente
  const bg = ctx.createLinearGradient(0, 0, canvas.width, 0);
  bg.addColorStop(0, '#1a1c2e');
  bg.addColorStop(1, '#16182b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Borda lateral colorida
  ctx.fillStyle = '#5865f2';
  ctx.fillRect(0, 0, 8, canvas.height);

  // Avatar
  const avatarURL = user.displayAvatarURL({ extension: 'png', size: 256 });
  try {
    const avatar = await loadImage(avatarURL);
    const avatarX = 50;
    const avatarY = 41;
    const avatarSize = 200;

    // Circulo do avatar
    ctx.save();
    ctx.beginPath();
    ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(avatar, avatarX, avatarY, avatarSize, avatarSize);
    ctx.restore();

    // Borda do avatar
    ctx.beginPath();
    ctx.arc(avatarX + avatarSize / 2, avatarY + avatarSize / 2, avatarSize / 2 + 3, 0, Math.PI * 2);
    ctx.strokeStyle = '#5865f2';
    ctx.lineWidth = 4;
    ctx.stroke();
  } catch {
    // se o avatar não carregar, desenha um circulo cinza
    ctx.beginPath();
    ctx.arc(150, 141, 100, 0, Math.PI * 2);
    ctx.fillStyle = '#2f3136';
    ctx.fill();
  }

  // Nome do usuário
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 36px Arial, sans-serif';
  const displayName = user.displayName || user.username;
  ctx.fillText(displayName.length > 18 ? displayName.slice(0, 18) + '...' : displayName, 290, 90);

  // Username menor
  ctx.fillStyle = '#a3a8b0';
  ctx.font = '20px Arial, sans-serif';
  ctx.fillText('@' + user.username, 290, 120);

  // Labels de Rank e Level
  ctx.textAlign = 'right';

  ctx.fillStyle = '#a3a8b0';
  ctx.font = '22px Arial, sans-serif';
  ctx.fillText('RANK', 750, 80);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 40px Arial, sans-serif';
  ctx.fillText('#' + rank, 820, 82);

  ctx.fillStyle = '#a3a8b0';
  ctx.font = '22px Arial, sans-serif';
  ctx.fillText('LEVEL', 860, 80);

  ctx.fillStyle = '#5865f2';
  ctx.font = 'bold 40px Arial, sans-serif';
  ctx.fillText(String(profile.level), 900, 82);

  // Barra de XP
  const barX = 290;
  const barY = 180;
  const barWidth = 590;
  const barHeight = 40;
  const barRadius = 20;

  const currentLevelXp = getTotalXpForLevel(profile.level);
  const nextLevelXp = getTotalXpForLevel(profile.level + 1);
  const xpIntoLevel = profile.xp - currentLevelXp;
  const xpNeededForNext = nextLevelXp - currentLevelXp;
  const progress = Math.min(Math.max(xpIntoLevel / xpNeededForNext, 0), 1);

  // Fundo da barra
  ctx.beginPath();
  ctx.moveTo(barX + barRadius, barY);
  ctx.lineTo(barX + barWidth - barRadius, barY);
  ctx.quadraticCurveTo(barX + barWidth, barY, barX + barWidth, barY + barRadius);
  ctx.lineTo(barX + barWidth, barY + barHeight - barRadius);
  ctx.quadraticCurveTo(barX + barWidth, barY + barHeight, barX + barWidth - barRadius, barY + barHeight);
  ctx.lineTo(barX + barRadius, barY + barHeight);
  ctx.quadraticCurveTo(barX, barY + barHeight, barX, barY + barHeight - barRadius);
  ctx.lineTo(barX, barY + barRadius);
  ctx.quadraticCurveTo(barX, barY, barX + barRadius, barY);
  ctx.closePath();
  ctx.fillStyle = '#484b57';
  ctx.fill();

  // Preenchimento da barra
  const fillWidth = Math.max(barWidth * progress, barRadius * 2);
  if (progress > 0) {
    ctx.beginPath();
    ctx.moveTo(barX + barRadius, barY);
    ctx.lineTo(barX + fillWidth - barRadius, barY);
    ctx.quadraticCurveTo(barX + fillWidth, barY, barX + fillWidth, barY + barRadius);
    ctx.lineTo(barX + fillWidth, barY + barHeight - barRadius);
    ctx.quadraticCurveTo(barX + fillWidth, barY + barHeight, barX + fillWidth - barRadius, barY + barHeight);
    ctx.lineTo(barX + barRadius, barY + barHeight);
    ctx.quadraticCurveTo(barX, barY + barHeight, barX, barY + barHeight - barRadius);
    ctx.lineTo(barX, barY + barRadius);
    ctx.quadraticCurveTo(barX, barY, barX + barRadius, barY);
    ctx.closePath();

    const barGradient = ctx.createLinearGradient(barX, 0, barX + fillWidth, 0);
    barGradient.addColorStop(0, '#5865f2');
    barGradient.addColorStop(1, '#8b9cf7');
    ctx.fillStyle = barGradient;
    ctx.fill();
  }

  // Texto de XP na barra
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px Arial, sans-serif';
  ctx.fillText(`${xpIntoLevel.toLocaleString()} / ${xpNeededForNext.toLocaleString()} XP`, barX + barWidth - 15, barY + 26);

  // Total de mensagens
  ctx.textAlign = 'left';
  ctx.fillStyle = '#72767d';
  ctx.font = '16px Arial, sans-serif';
  ctx.fillText(`${profile.totalMessages.toLocaleString()} messages`, 290, 250);

  return canvas.toBuffer('image/png');
}

module.exports = { generateRankCard };