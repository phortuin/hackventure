# Hackventure

Hyperlink adventure game. Needs Node 22.12 or newer.

- `npm install`
- `npm run dev` starts a development server that reloads on changes
- `npm start` builds the game and serves it on http://localhost:3025
- `npm run build:preview` builds the game as one file, `static-preview/index.html`, for hosts without url routing

Inbox mails, chats, calls, endings and terminal files are in `src/content`. What the game remembers about the player is in `src/game.js`. The terminal commands are in `src/mash.js`.
