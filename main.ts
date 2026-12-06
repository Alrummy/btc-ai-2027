// make.fun entry: writes the competition text to entry.txt
const fs = require('fs');
const path = require('path');

// Joke: the smarter the agent gets, the faster it makes the same old human mistake.
const text =
  'In 2027 an AI agent will hold more Bitcoin than most humans and will still panic-sell the dip — just faster, with a spreadsheet.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outFile = path.join(outDir, 'entry.txt');

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outFile, text + '\n', 'utf8');
