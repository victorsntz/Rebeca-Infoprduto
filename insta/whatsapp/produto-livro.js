const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto('file://' + __dirname + '/produto-livro.html');
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.locator('#p').screenshot({ path: __dirname + '/produto-livro.png' });
  await b.close();
})();
