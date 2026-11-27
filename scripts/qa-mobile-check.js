const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.join(__dirname, '..', 'public', 'qa_screenshots');

const pendingMobile = [
  { name: 'what_we_brew', path: '/what-we-brew' },
  { name: 'case_studies', path: '/case-studies' },
  { name: 'clientele', path: '/clientele' },
  { name: 'our_motto', path: '/our-motto' },
  { name: 'who_we_are', path: '/who-we-are' }
];

for (const r of pendingMobile) {
  const url = `http://127.0.0.1:3000${r.path}`;
  const outFile = path.join(outDir, `${r.name}_mobile_375.png`);
  const cmd = `"${chromePath}" --headless=new --hide-scrollbars --window-size=375,812 --virtual-time-budget=2000 --screenshot="${outFile}" "${url}"`;
  try {
    execSync(cmd, { stdio: 'ignore', timeout: 25000 });
    const exists = fs.existsSync(outFile);
    const size = exists ? fs.statSync(outFile).size : 0;
    console.log(`[PASS] ${r.name} @ mobile_375: ${size} bytes`);
  } catch (e) {
    console.error(`[FAIL] ${r.name} @ mobile_375:`, e.message);
  }
}
