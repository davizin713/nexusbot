# NexusBot

NexusBot is a modular Discord bot built with **discord.js**, **Express**, and **MongoDB**.  
It started as a clean base for moderation and tickets, and grew into a more complete community bot with a web dashboard, custom ticket panel builder, XP system, rank cards, and server-specific configuration.

The goal of the project is simple: keep it practical, self-hostable, and easy to extend without turning the codebase into a mess.

---

## Features

### Moderation
- `/ban`
- `/kick`
- `/timeout`
- `/warn`
- `/warnings`
- `/clear`
- Persistent warnings stored in MongoDB
- Configurable moderation log channel

### Tickets
- Ticket panel command with button-based opening
- Private ticket channels
- Support role access
- Ticket transcripts saved as HTML
- Ticket records stored in MongoDB
- Ticket panel fully configurable from the dashboard:
  - embed title
  - embed description
  - embed color
  - button text
  - button color
- Live preview of the ticket embed directly in the dashboard

### Automations
- Welcome message system
- Leave/member logs
- Autorole for new members
- Per-server automation settings

### Leveling
- XP system based on chat activity
- Level-up detection
- `/rank` command with generated rank card image
- `/leaderboard` command
- Web leaderboard page in the dashboard

### Dashboard
- Discord OAuth2 login
- Server list with manageable guilds
- Server-specific configuration page
- Ticket customization tools
- Clean and simple UI focused on usability

### Bot Core
- Modular slash command loader
- Event loader
- Component loader for buttons, modals, and select menus
- Cooldown system
- Friendly error handling
- MongoDB-backed configuration per guild

---

## Stack

- **Node.js** 18+
- **JavaScript**
- **discord.js** v14
- **Express**
- **EJS**
- **MongoDB**
- **Mongoose**
- **Discord OAuth2**
- **dotenv**
- **ESLint**
- **Prettier**
- **canvas** (for rank cards)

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
A Discord application with a bot token
A Discord application configured with OAuth2 redirect
Installation
Bash

git clone https://github.com/davizin713/nexusbot.git
cd nexusbot
npm install
Environment Configuration
Copy the example file:

Bash

cp .env.example .env
Then fill your .env file with your own values:

env

# Discord
BOT_TOKEN=your_bot_token_here
CLIENT_ID=your_client_id
CLIENT_SECRET=your_client_secret
GUILD_ID=your_dev_guild_id_for_testing

# MongoDB
MONGO_URI=mongodb://localhost:27017/nexusbot

# Dashboard
DASHBOARD_PORT=3000
SESSION_SECRET=change_this_to_something_random
CALLBACK_URL=http://localhost:3000/auth/callback
Discord Setup
In the Discord Developer Portal:

Bot
Enable:

Server Members Intent
Message Content Intent
OAuth2
Add this redirect URL:

txt

http://localhost:3000/auth/callback
Deploy Commands
Bash

npm run deploy
If GUILD_ID is set, commands will be deployed instantly to that server for testing.

Run the Project
Bash

npm start
The dashboard will be available at:

txt

http://localhost:3000
Main Commands
Utility
/ping
/avatar
/userinfo
/serverinfo
/roleinfo
/rank
/leaderboard
Moderation
/ban
/kick
/timeout
/warn
/warnings
/clear
Tickets
/ticket-panel
Admin
/setup-logs
/setup-welcome
/setup-autorole
/setup-tickets
Dashboard Highlights
The dashboard currently allows you to:

configure moderation logs
configure welcome messages
configure autorole
configure ticket category and staff role
customize the ticket panel embed
customize ticket button text and color
preview the ticket panel live before saving
view a server leaderboard page
Why this project exists
There are a lot of Discord bots that do everything and somehow still feel limited.

NexusBot is my attempt at building a bot that feels more maintainable and practical:

one codebase
modular structure
usable dashboard
solid database models
enough features to run a real server
easy to keep expanding
Roadmap
Things that would be great to add next:

level rewards / role rewards
reaction roles from dashboard
custom commands
message edit/delete logging
dashboard analytics
better transcript viewer
multi-panel ticket presets
theme improvements in dashboard
Contributing
If you want to contribute, feel free to fork the repo and open a pull request.

A few basic expectations:

keep the code style consistent
avoid unnecessary abstraction
prefer small, focused changes
run formatting/linting if needed