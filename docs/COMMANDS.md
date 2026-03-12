# NexusBot Commands

## Utility
| Command | Description |
|---------|-------------|
| `/ping` | Check bot latency |
| `/avatar [user]` | Get a user's avatar |
| `/userinfo [user]` | Get info about a user |
| `/serverinfo` | Get server info |
| `/roleinfo <role>` | Get info about a role |

## Moderation
| Command | Description | Permission |
|---------|-------------|------------|
| `/ban <user> [reason] [delete_days]` | Ban a member | Ban Members |
| `/kick <user> [reason]` | Kick a member | Kick Members |
| `/timeout <user> <duration> [reason]` | Timeout a member | Moderate Members |
| `/warn <user> <reason>` | Warn a member | Moderate Members |
| `/warnings <user>` | View warnings | Moderate Members |
| `/clear <amount> [from]` | Bulk delete messages | Manage Messages |

## Tickets
| Command | Description | Permission |
|---------|-------------|------------|
| `/ticket-panel` | Send the ticket panel | Manage Guild |

## Admin
| Command | Description | Permission |
|---------|-------------|------------|
| `/setup-logs <channel>` | Set mod log channel | Manage Guild |
| `/setup-welcome <channel> [message]` | Configure welcome | Manage Guild |
| `/setup-autorole <role>` | Set auto role | Manage Guild |
| `/setup-tickets <category> <staff-role>` | Configure tickets | Manage Guild |
