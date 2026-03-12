# NexusBot

A modular Discord bot built with discord.js, featuring moderation tools, a ticket system, server automations, and a web dashboard with Discord OAuth2.

Built as a solid foundation for community servers that need more than what most bots offer out of the box - without the bloat. Designed to be self-hosted, easy to extend, and straightforward to configure.

## Features

- **Moderation** - ban, kick, timeout, warn system with persistent warnings and configurable log channel
- **Tickets** - button-based ticket system with private channels, staff roles, and HTML transcripts
- **Automations** - welcome/leave messages, auto role, member logging
- **Dashboard** - web panel with Discord OAuth2, per-server configuration, clean UI
- **Per-server config** - everything stored in MongoDB, each server gets its own settings
- **Slash commands** - all commands use Discord's slash command system
- **Components** - buttons, select menus, and modals handled through a clean loader

## Stack

- Node.js (18+)
- discord.js v14
- Express + EJS
- MongoDB + Mongoose
- Discord OAuth2

## Getting Started

### Prerequisites

- Node.js 18 or newer
- MongoDB (local or Atlas)
- A Discord application with bot token

### Installation

```bash
git clone https://github.com/yourusername/nexusbot.git
cd nexusbot
npm install
Configuration
Bash

cp .env.example .env
Fill in your .env with bot token, client ID/secret, MongoDB URI, etc.

Deploy Commands
Bash

npm run deploy
Run
Bash

npm start
Dashboard will be available at http://localhost:3000.

License
MIT
