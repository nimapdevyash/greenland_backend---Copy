const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const moment = require('moment');

exports.generatePaymentReceipt = async(data) => {
  let html = fs.readFileSync(path.join('utils','templates','paymentReceipt.html'), 'utf8');
  const css = fs.readFileSync(path.join('utils','templates','css','paymentReceipt.css'), 'utf8');
  const now = moment();

  html = html.replace('</head>', `<style>${css}</style></head>`);
  const fileName = `Payment Receipt-${Date.now()}.pdf`;
  const replacements = {
    '{{name}}': data.name,
    '{{quantity}}': data.quantity,
    '{{amount}}': data.amount,
    '{{taxAmount}}': data.taxAmount,
    '{{totalAmount}}': data.totalAmount,
  };

  for (const key in replacements) {
    html = html.replace(new RegExp(key, 'g'), replacements[key]);
  }

    const browser = await puppeteer.launch({
    headless: "new",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
    ],
  });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'domcontentloaded', timeout: 0 });


  const pdfPath = path.join('public','uploads', fileName);
  await page.pdf({ path: pdfPath, format: 'A4', printBackground: true });

  await browser.close();

  return process.env.BASE_URL + "/uploads/" + fileName;
}