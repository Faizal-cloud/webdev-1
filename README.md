# Smart Utility Toolkit

Lab Assignment 1 — Web Dev III (Node.js & Express Backend), 
Built using only Node.js core modules: `process`, `http`, `fs`, `crypto`.

## Files

- `calculator.js` — CLI calculator using `process.argv`
- `modules/isEven.js`, `modules/logger.js` — custom reusable modules
- `app.js` — demonstrates importing/reusing the custom modules
- `server.js` — HTTP server with `/`, `/about`, `/contact` routes and 404 handling
- `fileManager.js` — file CRUD using `fs` (create, read, update, delete)
- `dice.js` — random dice roller using `crypto`

## How to run

```bash
# Calculator
node calculator.js add 10 5
node calculator.js sub 10 5
node calculator.js mul 10 5
node calculator.js div 10 5

# Custom module demo
node app.js

# HTTP server (then visit http://localhost:3000/, /about, /contact)
node server.js

# File manager (create -> read -> update -> read -> delete)
node fileManager.js

# Dice generator (roll once, or pass a count)
node dice.js
node dice.js 5
```
