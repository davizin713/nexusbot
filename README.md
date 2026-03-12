# NexusBot

NexusBot is a modular Discord bot built with **discord.js**, **Express**, and **MongoDB**.
It started as a clean base for moderation and tickets, and grew into a more complete community bot with a web dashboard, visual editors, XP system, rank cards, reaction roles, and server-specific configuration.

The goal is straightforward: keep it practical, self-hostable, and easy to extend without overcomplicating things.

---

## Features

### Moderation
- `/ban`, `/kick`, `/timeout`
- `/warn` and `/warnings` with persistent storage
- `/clear` with user filter
- Configurable moderation log channel

### Tickets
- Button-based ticket opening
- Private ticket channels with staff role access
- Ticket transcripts saved as HTML
- Ticket records stored in MongoDB
- Full ticket panel customization from the dashboard:
  - embed title, description, and color
  - button text and button color
  - live preview while editing

### Automations
- Welcome message system with variables
- Leave/member logging
- Autorole for new members
- Per-server configuration

### Leveling
- XP earned through chat activity (with cooldown)
- Level-up notifications
- `/rank` command with generated rank card image
- `/leaderboard` command
- Web leaderboard page in the dashboard

### Reaction Roles
- Visual editor in the dashboard to build role panels
- Support for buttons or dropdown menus
- Add multiple roles with custom labels and emojis
- Live preview of the panel while building
- Send to any channel directly from the dashboard
- Members click to toggle roles on/off
- Multiple panels per server

### Dashboard
- Discord OAuth2 login
- Server list showing manageable guilds
- Server-specific settings page
- Ticket panel editor with live preview
- Role panel editor with live preview
- Leaderboard page
- Quick links section for fast navigation

### Bot Core
- Modular slash command loader
- Event handler
- Component handler for buttons, modals, and select menus
- Cooldown system
- Permission checks
- Centralized error handling
- MongoDB-backed configuration per guild

---

## Stack

- Node.js 18+
- JavaScript
- discord.js v14
- Express
- EJS
- MongoDB + Mongoose
- Discord OAuth2
- canvas
- dotenv

---

## Project Structure

```txt
src/
├── commands/
│   ├── admin/
│   ├── moderation/
│   ├── tickets/
│   └── utility/
├── components/
│   ├── roles/
│   └── tickets/
├── config/
├── events/
├── handlers/
├── models/
├── services/
└── utils/

dashboard/
├── middlewares/
├── public/
├── routes/
└── views/

docs/
transcripts/
Getting Started
Prerequisites
Node.js 18 or newer
MongoDB (local or Atlas)
A Discord application with bot token and OAuth2 configured
Installation
Bash

git clone https://github.com/davizin713/nexusbot.git
cd nexusbot
npm install
Environment
Bash

cp .env.example .env
Fill in your .env:

env

BOT_TOKEN=your_bot_token_here
CLIENT_ID=your_client_id
CLIENT_SECRET=your_client_secret
GUILD_ID=your_dev_guild_id

MONGO_URI=mongodb://localhost:27017/nexusbot

DASHBOARD_PORT=3000
SESSION_SECRET=any_random_string
CALLBACK_URL=http://localhost:3000/auth/callback
Discord Developer Portal
Under Bot, enable:

Server Members Intent
Message Content Intent
Under OAuth2, add redirect:

text

http://localhost:3000/auth/callback
Deploy and Run
Bash

npm run deploy
npm start
Dashboard available at http://localhost:3000.

Commands
Utility
Command	Description
/ping	Bot latency
/avatar	User avatar
/userinfo	User details
/serverinfo	Server details
/roleinfo	Role details
/rank	XP rank card
/leaderboard	Server XP ranking
Moderation
Command	Description
/ban	Ban a member
/kick	Kick a member
/timeout	Timeout a member
/warn	Warn a member
/warnings	View warnings
/clear	Bulk delete messages
Tickets
Command	Description
/ticket-panel	Send ticket panel
Admin
Command	Description
/setup-logs	Set log channel
/setup-welcome	Configure welcome
/setup-autorole	Set autorole
/setup-tickets	Configure tickets
Dashboard Pages
Home -- bot stats
Server list -- pick a server to manage
Server settings -- moderation, welcome, autorole, tickets
Ticket editor -- customize embed and button with live preview
Role panels -- create, edit, and send reaction role panels
Role panel editor -- visual builder with live Discord mockup
Leaderboard -- server XP ranking table
Roadmap
Level rewards (roles at certain levels)
Custom commands from dashboard
Message edit/delete logging
Dashboard analytics and stats
Better transcript viewer
Multi-panel ticket presets
Embed builder tool
Contributing
Fork the repo, make your changes, open a PR.

Keep it clean:

consistent code style
small focused changes
no unnecessary abstraction
License
MIT -- see LICENSE