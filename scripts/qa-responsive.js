const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.join(__dirname, '..', 'public', 'qa_screenshots');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const viewports = [
  { name: 'mobile_375', width: 375, height: 812 },
  { name: 'tablet_768', width: 768, height: 1024 },
  { name: 'desktop_1440', width: 1440, height: 900 }
];

const routes = [
  { name: 'home', path: '/' },
  { name: 'contact_us', path: '/contact-us' },
  { name: 'careers', path: '/careers' },
  { name: 'what_we_brew', path: '/what-we-brew' },
  { name: 'case_studies', path: '/case-studies' },
  { name: 'clientele', path: '/clientele' }
];

async function run() {
  console.log('Starting automated responsive QA test...');
  for (const vp of viewports) {
    for (const r of routes) {
      const url = `http://127.0.0.1:3000${r.path}`;
      const outFile = path.join(outDir, `${r.name}_${vp.name}.png`);
      const cmd = `"${chromePath}" --headless=new --hide-scrollbars --window-size=${vp.width},${vp.height} --virtual-time-budget=4000 --screenshot="${outFile}" "${url}"`;
      try {
        execSync(cmd, { stdio: 'ignore', timeout: 15000 });
        const exists = fs.existsSync(outFile);
        const size = exists ? fs.statSync(outFile).size : 0;
        console.log(`[PASS] ${r.name} @ ${vp.name} (${vp.width}x${vp.height}): ${size} bytes`);
      } catch (e) {
        console.error(`[FAIL] ${r.name} @ ${vp.name}:`, e.message);
      }
    }
  }
  console.log('Finished capturing responsive QA screenshots.');
}

run();
