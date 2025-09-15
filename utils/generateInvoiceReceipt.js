const puppeteer = require("puppeteer");
const fs = require("fs");
const path = require("path");

exports.generateInvoiceReceipt = async (data) => {
  let html = fs.readFileSync(
    path.join("utils", "templates", "invoiceReceipt.html"),
    "utf8"
  );
  const css = fs.readFileSync(
    path.join("utils", "templates", "css", "invoiceReceipt.css"),
    "utf8"
  );

  html = html.replace("</head>", `<style>${css}</style></head>`);
  const fileName = `Invoice Receipt-${Date.now()}.pdf`;
  let itemName;
  if(data?.serviceInterest?.serviceProvider){
    itemName = data?.subscriptionPlan?.name +  " Subscription" 
  }else if(data?.subscriptionPlan){
    itemName = data?.serviceInterest?.serviceProvider?.businessName + " Service" 
  }else{
    itemName = "No Name" 
  };
  const replacements = {
    "{{invoiceNumber}}": data?.orderDetail?.invoiceNo || "No Invoice Number",
    "{{invoiceDate}}": data?.orderDetail?.createdAt.toLocaleString() || new Date().toLocaleString(),
    "{{orderNumber}}": data?.orderNumber || "Order Number",
    "{{buyerName}}": data?.buyer?.firstName || "No Name Amount",
    "{{buyerEmail}}": data?.buyer?.email || "no@email.com",
    "{{buyerMobile}}": data?.buyer?.mobile || "no Number",
    "{{itemName}}": itemName,
    "{{quantity}}": 1,
    "{{amount}}": data?.amount,
    "{{totalAmount}}": data?.totalAmount,
    "{{taxAmount}}": data?.taxAmount,
  };

  for (const key in replacements) {
    html = html.replace(new RegExp(key, "g"), replacements[key]);
  }

  const browser = await puppeteer.launch({
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: "domcontentloaded", timeout: 0 });

  const pdfPath = path.join("public", "uploads", fileName);
  await page.pdf({ path: pdfPath, format: "A4", printBackground: true });

  await browser.close();

  return process.env.BASE_URL + "/uploads/" + fileName;
};
