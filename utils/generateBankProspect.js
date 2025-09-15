const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');
const moment = require('moment');
const { property_listing_type_enums, furnished_type_enums } = require('./enums');

exports.generateBankProspect = ({
  age ,
  propertyName = "Could Not be shown",
  description = "",
  type =  "Could Not be shown",
  furnishedType = furnished_type_enums.notFurnished,
  carpetArea =  "Could Not be shown",
  amenityNames = [],
  location =  "Could Not be shown",
  price = "Could Not be shown",
  maintenancePrice = "Could Not be shown",
  ownerName = "Could Not be shown",
  ownerContact = "Could Not be shown",
}) => {
  const fileName = `${Date.now()}.pdf`;
  const filePath = path.join("public", "uploads", fileName);
  const doc = new PDFDocument({ margin: 50 });
  doc.pipe(fs.createWriteStream(filePath));

  doc
    .fontSize(18)
    .text("Bank Prospect - Property Details", {
      align: "center",
      underline: true,
    });
  doc.moveDown();

  doc.fontSize(12);

  doc.text(`Property Name: ${propertyName}`);
  doc.text(`Description: ${description}`);
  doc.text(`Type: ${type}`);
  doc.text(`Furnishing: ${furnishedType}`);
  doc.text(`Carpet Area: ${carpetArea}`);
  doc.text(`Construction Year: ${age ? new Date(age).getFullYear() : "Could Not be shown"}`);
  doc.text(`Amenities: ${amenityNames.join(", ")}`);
  doc.moveDown();

  // Section: Location
  doc.text("---");
  doc.text(`Location: ${location}`);
  doc.moveDown();

  // Section: Financial Details
  doc.text("---");
  doc.font("Helvetica-Bold").text("Financials:", { underline: true });
  doc.text(`Price:KR ${price.toLocaleString()}`); // formats 50000 to 50,000
  doc.text(`Maintenance:KR ${maintenancePrice}/month`);
  doc.moveDown();

  doc.text("---");
  // Contact Section
  doc.text(`Owner/Agent: ${ownerName}`);
  doc.text(`Contact: ${ownerContact}`);

  doc.end();

  return {
    url: filePath.replace("public", "").replace(/\\/g, "/"),
    extension: ".pdf",
    mimeType: "application/pdf",
  };
};