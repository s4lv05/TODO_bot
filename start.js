// start.js
console.clear(); // ✅ meno invasivo e compatibile

const deploy = require('./deploy-commands');
const startBot = require('./index');

(async () => {
  await deploy();
  startBot();
})();
