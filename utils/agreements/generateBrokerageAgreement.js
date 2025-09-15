const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const moment = require('moment');

exports.generateBrokerageAgreement = async(data) => {
  let html = fs.readFileSync(path.join('utils','templates','brokerageAgreement.html'), 'utf8');
  const css = fs.readFileSync(path.join('utils','templates','css','brokerageAgreement.css'), 'utf8');
  const now = moment();

  html = html.replace('</head>', `<style>${css}</style></head>`);
  const fileName = `BrokerageAgreement-${Date.now()}.pdf`;
  const sellerName = data?.firstName + " " + data?.lastName || "No Seller Name";
  const sellerAddress = data?.address?.stateName + " ," + data?.address?.cityName + " ," + data?.address?.mainAddress1 + " ," + data?.address?.mainAddress2;  
  const replacements = {
    '{{dateInYearFormat}}': now.format("YYYY-MM-DD"),
    '{{sellerName}}': sellerName,
    '{{cvr/cpr}}': data?.registeredId || "No Cvp/Cpr Registration",
    '{{sellerAddress}}':sellerAddress,
    '{{sellerMobile}}':data?.mobile || "No Mobile Number",
    '{{sellerEmail}}': data?.email,
    '{{description}}': data?.description || "No Deposit",
    '{{price}}':data?.price,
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
  await page.pdf({ path: pdfPath, format: 'A3', printBackground: true });

  await browser.close();

  return { url: `/uploads/${fileName}`, mimeType: 'application/pdf', extension: '.pdf' };
}