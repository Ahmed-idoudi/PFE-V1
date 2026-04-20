const fs = require('fs');
const pdf = require('pdf-parse');

async function parse() {
  try {
    const dataBuffer = fs.readFileSync('Memoire\Memoire (6).pdf');
    const data = await pdf(dataBuffer);
    fs.writeFileSync('copie_final.txt', data.text);
    console.log('Extracted ' + data.numpages + ' pages');
  } catch (err) {
    console.error('Error parsing:', err);
  }
}
parse();
