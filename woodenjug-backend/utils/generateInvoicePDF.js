import PDFDocument from "pdfkit";
import fs from "fs";

export const generateInvoicePDF = (order) => {
  return new Promise((resolve, reject) => {
    const folderPath = "./invoices";
    if (!fs.existsSync(folderPath)) fs.mkdirSync(folderPath);

    const filePath = `${folderPath}/${order.orderNumber}.pdf`;

    const doc = new PDFDocument({
      size: "A4",
      margin: 0,
      bufferPages: true,
    });

    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // Color palette
    const colors = {
      black: "#000000",
      gold: "#D4AF37",
      lightGold: "#F4E5B8",
      white: "#FFFFFF",
      darkGray: "#333333",
      mediumGray: "#666666",
      lightGray: "#CCCCCC",
    };

    // ============================================
    // HEADER SECTION - Black background with gold
    // ============================================
    doc.rect(0, 0, 595.28, 180).fill(colors.black);

    // Company name with elegant styling
    doc.fontSize(36)
      .fillColor(colors.gold)
      .font("Helvetica-Bold")
      .text("WOODEN JUG", 50, 45);

    // Tagline or subtitle
    doc.fontSize(12)
      .fillColor(colors.white)
      .font("Helvetica")
      .text("Premium Handcrafted Woodwork", 50, 90);

    // Decorative gold line
    doc.moveTo(50, 115)
      .lineTo(250, 115)
      .lineWidth(2)
      .strokeColor(colors.gold)
      .stroke();

    // INVOICE title on right side
    doc.fontSize(40)
      .fillColor(colors.gold)
      .font("Helvetica-Bold")
      .text("INVOICE", 350, 45, { align: "right", width: 195 });

    // Invoice details in white on black background
    doc.fontSize(10)
      .fillColor(colors.white)
      .font("Helvetica");

    const invoiceY = 95;
    doc.text(`Invoice No: ${order.orderNumber}`, 350, invoiceY, { align: "right", width: 195 });
    doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString()}`, 350, invoiceY + 15, { align: "right", width: 195 });
    doc.text(`Status: ${order.status.toUpperCase()}`, 350, invoiceY + 30, { align: "right", width: 195 });

    // ============================================
    // CUSTOMER & ADDRESS SECTION
    // ============================================
    let currentY = 220;

    // Two-column layout for customer info
    // Left column - Bill To
    doc.fontSize(14)
      .fillColor(colors.gold)
      .font("Helvetica-Bold")
      .text("BILL TO", 50, currentY);

    currentY += 25;

    doc.fontSize(11)
      .fillColor(colors.darkGray)
      .font("Helvetica-Bold")
      .text(order.customer.name, 50, currentY);

    currentY += 18;

    doc.fontSize(10)
      .fillColor(colors.mediumGray)
      .font("Helvetica")
      .text(order.customer.email, 50, currentY);

    currentY += 15;

    if (order.customer.phone) {
      doc.text(order.customer.phone, 50, currentY);
      currentY += 15;
    }

    // Right column - Billing Address
    let addressY = 220;

    doc.fontSize(14)
      .fillColor(colors.gold)
      .font("Helvetica-Bold")
      .text("BILLING ADDRESS", 320, addressY);

    addressY += 25;

    doc.fontSize(10)
      .fillColor(colors.mediumGray)
      .font("Helvetica")
      .text(order.billing.street, 320, addressY, { width: 225 });

    addressY += 15;

    doc.text(`${order.billing.city}, ${order.billing.state}`, 320, addressY);
    addressY += 15;
    doc.text(order.billing.country, 320, addressY);

    // Decorative horizontal line separator
    currentY = Math.max(currentY, addressY) + 30;
    doc.moveTo(50, currentY)
      .lineTo(545, currentY)
      .lineWidth(1)
      .strokeColor(colors.lightGold)
      .stroke();

    // ============================================
    // ORDER ITEMS TABLE
    // ============================================
    currentY += 30;

    doc.fontSize(16)
      .fillColor(colors.gold)
      .font("Helvetica-Bold")
      .text("ORDER DETAILS", 50, currentY);

    currentY += 35;

    // Table header with gold background
    doc.rect(50, currentY, 495, 30)
      .fill(colors.black);

    doc.fontSize(11)
      .fillColor(colors.gold)
      .font("Helvetica-Bold");

    const headerY = currentY + 10;
    doc.text("PRODUCT", 60, headerY, { width: 200 });
    doc.text("QTY", 280, headerY, { width: 50, align: "center" });
    doc.text("UNIT PRICE", 340, headerY, { width: 80, align: "right" });
    doc.text("TOTAL", 450, headerY, { width: 80, align: "right" });

    currentY += 30;

    // Table rows with alternating background
    doc.font("Helvetica").fontSize(10);

    order.items.forEach((item, index) => {
      const total = item.quantity * item.price;
      
      // Alternating row colors for better readability
      if (index % 2 === 0) {
        doc.rect(50, currentY, 495, 25).fill(colors.lightGold);
      } else {
        doc.rect(50, currentY, 495, 25).fill(colors.white);
      }

      const textY = currentY + 8;

      doc.fillColor(colors.darkGray);
      doc.text(item.name, 60, textY, { width: 200, ellipsis: true });
      doc.text(item.quantity.toString(), 280, textY, { width: 50, align: "center" });
      doc.text(`$${item.price.toFixed(2)}`, 340, textY, { width: 80, align: "right" });
      
      doc.fillColor(colors.black).font("Helvetica-Bold");
      doc.text(`$${total.toFixed(2)}`, 450, textY, { width: 80, align: "right" });

      doc.font("Helvetica");
      currentY += 25;
    });

    // Border around table
    doc.rect(50, 220 + 70, 495, currentY - (220 + 70))
      .lineWidth(1)
      .strokeColor(colors.lightGray)
      .stroke();

    // ============================================
    // TOTALS SECTION
    // ============================================
    currentY += 20;

    const totalsX = 340;
    const valuesX = 450;

    doc.fontSize(10)
      .fillColor(colors.mediumGray)
      .font("Helvetica");

    // Subtotal
    doc.text("Subtotal:", totalsX, currentY, { width: 100, align: "right" });
    doc.fillColor(colors.darkGray);
    doc.text(`$${order.subtotal.toFixed(2)}`, valuesX, currentY, { width: 80, align: "right" });
    currentY += 18;

    // Discount (if applicable)
    if (order.discount > 0) {
      doc.fillColor(colors.mediumGray);
      doc.text(`Discount (${order.discount}%):`, totalsX, currentY, { width: 100, align: "right" });
      doc.fillColor(colors.darkGray);
      doc.text(`-$${((order.subtotal * order.discount) / 100).toFixed(2)}`, valuesX, currentY, { width: 80, align: "right" });
      currentY += 18;
    }

    // Tax
    doc.fillColor(colors.mediumGray);
    doc.text("Tax:", totalsX, currentY, { width: 100, align: "right" });
    doc.fillColor(colors.darkGray);
    doc.text(`$${order.tax.toFixed(2)}`, valuesX, currentY, { width: 80, align: "right" });
    currentY += 25;

    // Gold line before total
    doc.moveTo(totalsX, currentY)
      .lineTo(530, currentY)
      .lineWidth(2)
      .strokeColor(colors.gold)
      .stroke();

    currentY += 15;

    // Total with black background and gold text
    doc.rect(totalsX - 10, currentY - 5, 200, 35)
      .fill(colors.black);

    doc.fontSize(14)
      .fillColor(colors.gold)
      .font("Helvetica-Bold")
      .text("TOTAL PAID:", totalsX, currentY + 5, { width: 100, align: "right" });

    doc.fontSize(16);
    doc.text(`$${order.total.toFixed(2)}`, valuesX, currentY + 5, { width: 80, align: "right" });

    // ============================================
    // FOOTER SECTION
    // ============================================
    const footerY = 750;

    // Gold decorative line
    doc.moveTo(50, footerY)
      .lineTo(545, footerY)
      .lineWidth(2)
      .strokeColor(colors.gold)
      .stroke();

    // Thank you message
    doc.fontSize(12)
      .fillColor(colors.gold)
      .font("Helvetica-Bold")
      .text("THANK YOU FOR YOUR BUSINESS!", 50, footerY + 15, { align: "center", width: 495 });

    // Contact information
    doc.fontSize(9)
      .fillColor(colors.mediumGray)
      .font("Helvetica")
      .text("For inquiries: contact@woodenjug.com | www.woodenjug.com | +1 (555) 123-4567", 50, footerY + 35, { align: "center", width: 495 });

    // Page numbers
    const pages = doc.bufferedPageRange();
    for (let i = 0; i < pages.count; i++) {
      doc.switchToPage(i);
      doc.fontSize(8)
        .fillColor(colors.lightGray)
        .text(`Page ${i + 1} of ${pages.count}`, 50, footerY + 55, { align: "center", width: 495 });
    }

    doc.end();

    stream.on("finish", () => resolve(filePath));
    stream.on("error", reject);
  });
};