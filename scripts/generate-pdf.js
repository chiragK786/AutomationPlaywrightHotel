const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const html = path.resolve(__dirname, '../docs/project-guide.html');
  const pdf = path.resolve(__dirname, '../docs/SDET-Project-Guide.pdf');

  if (!fs.existsSync(html)) {
    throw new Error('docs/project-guide.html is missing');
  }

  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + html, { waitUntil: 'load' });
  await page.pdf({
    path: pdf,
    format: 'A4',
    printBackground: true,
    margin: { top: '16mm', bottom: '18mm', left: '14mm', right: '14mm' },
  });
  await browser.close();
  console.log('wrote', pdf);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
