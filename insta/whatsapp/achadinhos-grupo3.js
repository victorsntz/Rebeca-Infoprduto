const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1080 } });
  await p.goto('file://' + __dirname + '/achadinhos-grupo3.html');
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  for (const i of [1,2,3]) await p.locator('#p'+i).screenshot({ path: __dirname + `/achadinhos-casa-v${i}.png` });
  await b.close();
})();
