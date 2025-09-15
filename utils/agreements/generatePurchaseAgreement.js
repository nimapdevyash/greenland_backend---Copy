const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const moment = require('moment');
const { numberToWords } = require('../numberToWords');

exports.generatePurchaseAgreement = async(data) => {
  let html = fs.readFileSync(path.join('utils','templates','purchaseAgreement.html'), 'utf8');
  const css = fs.readFileSync(path.join('utils','templates','css','purchaseAgreement.css'), 'utf8');
  const now = moment();

  html = html.replace('</head>', `<style>${css}</style></head>`);
  const fileName = `PurchaseAgreement-${Date.now()}.pdf`;
  const sellerName = data?.seller?.firstName + " " + data?.seller?.lastName || "No Seller Name";
  const buyerName = data?.buyer?.firstName + " " + data?.buyer?.lastName || "No Buyer Name";
  const buyerAddress = data?.buyer?.address?.stateName + " ," + data?.buyer?.address?.cityName + " ," + data?.buyer?.address?.mainAddress1 + " ," + data?.buyer?.address?.mainAddress2;
   const sellerAddress = data?.seller?.address?.stateName + " ," + data?.seller?.address?.cityName + " ," + data?.seller?.address?.mainAddress1 + " ," + data?.seller?.address?.mainAddress2;  
   const propertyAddress = data?.property?.address?.stateName + " ," + data?.property?.address?.cityName + " ," + data?.property?.address?.mainAddress1 + " ," + data?.property?.address?.mainAddress2;
   const finalPrice = data?.property?.finalPrice || 0;
  const replacements = {
    '{{propertyName}}': data?.property?.propertyName || "No Property Name",
    '{{day}}': now.format('ddd'),
    '{{month}}': now.format("MMM"),
    '{{year}}': now.format("yyyy"),
    '{{sellerName}}': sellerName,
    '{{buyerName}}': buyerName,
    '{{finalPriceInWords}}': numberToWords(finalPrice) ,
    '{{finalPrice}}': finalPrice,
    '{{deposit}}': data?.property?.deposit || "No Deposit",
    '{{finalPriceDivide2}}':finalPrice,
    '{{sellerAddress}}': sellerAddress,
    '{{sellerEmail}}': data?.seller?.email || "no@gmail.com",
    '{{buyerAddress}}': buyerAddress,
    '{{buyerEmail}}': data?.buyer?.email || "no@gmail.com",
    '{{date}}': now.format("YYYY-MM-DD hh:mm:ss"),
    '{{propertyType}}' : data?.property?.propertyType?.name || "No property Type",
    '{{propertyAddress}}': propertyAddress,
    '{{propertyAmenities}}': data?.property?.propertyAmenities.map((data) => `<li>
            <span class="inline-input long">Amenity Name: ${data.name}, Amenity Description: ${data.description} </span>
          </li>`) ||`<li>
            <span class="inline-input long">Amenity Name: No Amenity, Amenity Description: No Amenity Description</span>
          </li>`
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

  return { url: `/uploads/${fileName}`, mimeType: 'application/pdf', extension: '.pdf' };
}