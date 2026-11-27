const { spawn } = require('child_process');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = 9333;

const routes = [
  '/',
  '/who-we-are',
  '/our-motto',
  '/what-we-brew',
  '/clientele',
  '/case-studies',
  '/careers',
  '/contact-us'
];

const viewports = [
  { width: 375, height: 812, name: 'Mobile (375px)' },
  { width: 768, height: 1024, name: 'Tablet (768px)' },
  { width: 1440, height: 900, name: 'Desktop (1440px)' }
];

function sendCommand(ws, method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = Math.floor(Math.random() * 1000000);
    const handler = (event) => {
      const msg = JSON.parse(event.data.toString());
      if (msg.id === id) {
        ws.removeEventListener('message', handler);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      }
    };
    ws.addEventListener('message', handler);
    ws.send(JSON.stringify({ id, method, params }));
  });
}

async function main() {
  const chrome = spawn(chromePath, [
    '--headless=new',
    `--remote-debugging-port=${PORT}`,
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check'
  ]);

  await new Promise(r => setTimeout(r, 2000));

  try {
    for (const vp of viewports) {
      console.log(`\n================ Testing ${vp.name} [${vp.width}x${vp.height}] ================`);
      for (const route of routes) {
        const targetRes = await fetch(`http://127.0.0.1:${PORT}/json/new?http://127.0.0.1:3000${route}`, { method: 'PUT' });
        const target = await targetRes.json();
        
        const ws = new WebSocket(target.webSocketDebuggerUrl);
        await new Promise((resolve) => ws.addEventListener('open', resolve));

        // Set device metrics
        await sendCommand(ws, 'Emulation.setDeviceMetricsOverride', {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: 2,
          mobile: vp.width < 992
        });

        // Navigate and wait
        await sendCommand(ws, 'Page.enable');
        await sendCommand(ws, 'Page.navigate', { url: `http://127.0.0.1:3000${route}` });
        await new Promise(r => setTimeout(r, 1200));

        // Evaluate overflow metrics in page
        const evalRes = await sendCommand(ws, 'Runtime.evaluate', {
          expression: `
            (() => {
              const docWidth = document.documentElement.clientWidth;
              const scrollWidth = document.documentElement.scrollWidth;
              const hasOverflow = scrollWidth > docWidth;
              
              let overflowing = [];
              if (hasOverflow) {
                const elements = document.querySelectorAll('*');
                for (const el of elements) {
                  const rect = el.getBoundingClientRect();
                  if (rect.right > docWidth + 2) {
                    overflowing.push({
                      tag: el.tagName,
                      class: (el.className || '').toString().slice(0, 50),
                      right: Math.round(rect.right),
                      docWidth
                    });
                  }
                }
              }
              return {
                docWidth,
                scrollWidth,
                hasOverflow,
                overflowingCount: overflowing.length,
                samples: overflowing.slice(0, 3)
              };
            })()
          `,
          returnByValue: true
        });

        const result = evalRes.result.value;
        if (result.hasOverflow) {
          console.log(`[OVERFLOW WARN] ${route} on ${vp.name}: scrollWidth=${result.scrollWidth} > docWidth=${result.docWidth}`);
          console.log('Sample overflowing elements:', result.samples);
        } else {
          console.log(`[PASS] ${route} on ${vp.name}: width=${result.docWidth}px, scrollWidth=${result.scrollWidth}px (zero horizontal scroll)`);
        }

        ws.close();
        await fetch(`http://127.0.0.1:${PORT}/json/close/${target.id}`);
      }
    }
  } catch (err) {
    console.error('CDP test error:', err);
  } finally {
    chrome.kill();
    console.log('\nFinished CDP overflow tests.');
  }
}

main();
