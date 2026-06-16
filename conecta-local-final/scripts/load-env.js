const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

// Load env files in priority order, but do NOT override existing process.env
// Priority: .env.local then .env
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  try {
    const parsed = dotenv.parse(fs.readFileSync(filePath));
    for (const key of Object.keys(parsed)) {
      if (process.env[key] === undefined) {
        process.env[key] = parsed[key];
      }
    }
  } catch (err) {
    // ignore errors during env parsing
  }
}

const projectRoot = path.resolve(__dirname, '..');
loadEnvFile(path.join(projectRoot, '.env.local'));
loadEnvFile(path.join(projectRoot, '.env'));

module.exports = {};
