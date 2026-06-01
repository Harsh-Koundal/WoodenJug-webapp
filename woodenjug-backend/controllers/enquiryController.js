import nodemailer from "nodemailer";

export const sendEnquiry = async (req, res) => {
  try {
    const {
      enquiryType,
      name,
      email,
      phone,
      company,
      quantity,
      message,

      // single product
      productId,
      productName,
      productImage,
      productCategory,
      productMaterial,
      productSKU,
      productStock,
      productDescription,

      // cart products
      products,
    } = req.body;

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // CART PRODUCTS HTML
    const cartProductsHtml = products?.length
      ? `
        <h3>🛒 Cart Products</h3>
        <table width="100%" cellpadding="6" style="border-collapse:collapse;">
          ${products
            .map(
              (item) => `
              <tr style="border-bottom:1px solid #eee;">
                <td><b>${item.name}</b></td>
                <td>Qty: ${item.quantity}</td>
              </tr>
            `
            )
            .join("")}
        </table>
      `
      : "";

    // SINGLE PRODUCT HTML
    const singleProductHtml = productName
      ? `
        <h3>📦 Product Information</h3>
        <table width="100%" cellpadding="6">
          <tr><td><b>Product Name</b></td><td>${productName}</td></tr>
          <tr><td><b>Product ID</b></td><td>${productId}</td></tr>
          <tr><td><b>Category</b></td><td>${productCategory || "-"}</td></tr>
          <tr><td><b>Material</b></td><td>${productMaterial || "-"}</td></tr>
          <tr><td><b>SKU</b></td><td>${productSKU || "-"}</td></tr>
          <tr><td><b>Stock</b></td><td>${productStock ?? "-"}</td></tr>
        </table>

        ${
          productImage
            ? `<img src="${productImage}" style="margin-top:15px;width:200px;border-radius:8px;" />`
            : ""
        }

        <p><b>Description:</b> ${productDescription || "-"}</p>
      `
      : "";

    await transporter.sendMail({
      from: `"Product Enquiry" <${process.env.MAIL_USER}>`,
      to: process.env.ADMIN_MAIL,
      subject:
        enquiryType === "CART"
          ? "🛒 New Cart Enquiry"
          : `📦 Product Enquiry – ${productName}`,
      html: `
        <div style="font-family:Arial;background:#f8f8f8;padding:20px;">
          <div style="max-width:700px;margin:auto;background:#fff;padding:20px;border-radius:10px;">
            <h2 style="color:#C5A059;">
              ${enquiryType === "CART" ? "🛒 Cart Enquiry" : "📦 Product Enquiry"}
            </h2>

            <p><b>Date:</b> ${new Date().toLocaleString()}</p>

            <hr/>

            <h3>👤 Customer Details</h3>
            <table width="100%" cellpadding="6">
              <tr><td><b>Name</b></td><td>${name}</td></tr>
              <tr><td><b>Email</b></td><td>${email}</td></tr>
              <tr><td><b>Phone</b></td><td>${phone || "-"}</td></tr>
              <tr><td><b>Company</b></td><td>${company || "-"}</td></tr>
              <tr><td><b>Quantity</b></td><td>${quantity || "-"}</td></tr>
            </table>

            <p><b>Message:</b></p>
            <p style="background:#f3f3f3;padding:10px;border-radius:6px;">
              ${message || "No message provided"}
            </p>

            <hr/>

            ${enquiryType === "CART" ? cartProductsHtml : singleProductHtml}

            <hr/>
            <p style="font-size:12px;color:#777;">Sent from Product Enquiry Page</p>
          </div>
        </div>
      `,
    });

    res.json({ success: true });
  } catch (err) {
    console.error("Enquiry Mail Error:", err);
    res.status(500).json({ message: "Failed to send enquiry" });
  }
};