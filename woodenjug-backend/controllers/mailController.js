import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

export const sendOrderEmail = async (order, pdfPath = null) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    // Format product list with better styling
    const productListHTML = order.items
      .map(
        (p) => `
        <tr style="border-bottom: 1px solid #f4e5b8;">
          <td style="padding: 12px 8px; color: #333;">${p.name}</td>
          <td style="padding: 12px 8px; text-align: center; color: #666;">${p.quantity}</td>
          <td style="padding: 12px 8px; text-align: right; color: #666;">$${p.price.toFixed(2)}</td>
          <td style="padding: 12px 8px; text-align: right; color: #000; font-weight: bold;">$${(p.price * p.quantity).toFixed(2)}</td>
        </tr>
      `
      )
      .join("");

    // Plain text version for admin
    const productListPlain = order.items
      .map(
        (p) =>
          `• ${p.name} (x${p.quantity}) - $${p.price.toFixed(2)} = $${(
            p.price * p.quantity
          ).toFixed(2)}`
      )
      .join("\n");

    // Calculate order summary
    const subtotal = order.subtotal || order.total;
    const discount = order.discount || 0;
    const discountAmount = (subtotal * discount) / 100;
    const tax = order.tax || 0;

    // ADMIN EMAIL - Detailed notification
    const adminMailOptions = {
      from: `"Wooden Jug Orders" <${process.env.MAIL_USER}>`,
      to: process.env.ADMIN_EMAIL,
      subject: `🎉 New Order Received — #${order.orderNumber} from ${order.customer.name}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background-color: #000000; padding: 40px 30px; text-align: center;">
                      <h1 style="margin: 0; color: #D4AF37; font-size: 32px; font-weight: bold;">WOODEN JUG</h1>
                      <p style="margin: 10px 0 0 0; color: #ffffff; font-size: 14px;">Premium Handcrafted Woodwork</p>
                    </td>
                  </tr>

                  <!-- Alert Badge -->
                  <tr>
                    <td style="padding: 30px 30px 20px 30px; text-align: center;">
                      <div style="background-color: #D4AF37; color: #000; display: inline-block; padding: 10px 30px; border-radius: 25px; font-weight: bold; font-size: 16px;">
                        💰 PAYMENT RECEIVED
                      </div>
                    </td>
                  </tr>

                  <!-- Order Info -->
                  <tr>
                    <td style="padding: 0 30px 20px 30px;">
                      <h2 style="color: #D4AF37; margin: 0 0 20px 0; font-size: 24px;">Order Details</h2>
                      
                      <table width="100%" cellpadding="8" cellspacing="0" style="border: 1px solid #f4e5b8; border-radius: 6px;">
                        <tr style="background-color: #f9f9f9;">
                          <td style="color: #666; font-weight: bold; width: 40%;">Order Number:</td>
                          <td style="color: #000; font-weight: bold;">#${order.orderNumber}</td>
                        </tr>
                        <tr>
                          <td style="color: #666; font-weight: bold;">Order Date:</td>
                          <td style="color: #000;">${new Date(order.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })}</td>
                        </tr>
                        <tr style="background-color: #f9f9f9;">
                          <td style="color: #666; font-weight: bold;">Payment Status:</td>
                          <td style="color: #28a745; font-weight: bold;">${order.status.toUpperCase()}</td>
                        </tr>
                        <tr>
                          <td style="color: #666; font-weight: bold;">Payment Method:</td>
                          <td style="color: #000;">${order.paymentMethod || 'Online Payment'}</td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Customer Info -->
                  <tr>
                    <td style="padding: 0 30px 20px 30px;">
                      <h2 style="color: #D4AF37; margin: 0 0 20px 0; font-size: 20px;">Customer Information</h2>
                      
                      <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td width="50%" style="vertical-align: top; padding-right: 15px;">
                            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; border-left: 3px solid #D4AF37;">
                              <h3 style="margin: 0 0 10px 0; color: #333; font-size: 14px;">Contact Details</h3>
                              <p style="margin: 5px 0; color: #666; font-size: 13px;"><strong>Name:</strong> ${order.customer.name}</p>
                              <p style="margin: 5px 0; color: #666; font-size: 13px;"><strong>Email:</strong> ${order.customer.email}</p>
                              <p style="margin: 5px 0; color: #666; font-size: 13px;"><strong>Phone:</strong> ${order.customer.phone || 'N/A'}</p>
                            </div>
                          </td>
                          <td width="50%" style="vertical-align: top; padding-left: 15px;">
                            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; border-left: 3px solid #D4AF37;">
                              <h3 style="margin: 0 0 10px 0; color: #333; font-size: 14px;">Billing Address</h3>
                              <p style="margin: 5px 0; color: #666; font-size: 13px;">${order.billing.street}</p>
                              <p style="margin: 5px 0; color: #666; font-size: 13px;">${order.billing.city}, ${order.billing.state}</p>
                              <p style="margin: 5px 0; color: #666; font-size: 13px;">${order.billing.country}</p>
                              ${order.billing.zipCode ? `<p style="margin: 5px 0; color: #666; font-size: 13px;">ZIP: ${order.billing.zipCode}</p>` : ''}
                            </div>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  ${order.shipping && order.shipping.street ? `
                  <!-- Shipping Address -->
                  <tr>
                    <td style="padding: 0 30px 20px 30px;">
                      <h2 style="color: #D4AF37; margin: 0 0 20px 0; font-size: 20px;">Shipping Address</h2>
                      <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; border-left: 3px solid #D4AF37;">
                        <p style="margin: 5px 0; color: #666; font-size: 13px;">${order.shipping.street}</p>
                        <p style="margin: 5px 0; color: #666; font-size: 13px;">${order.shipping.city}, ${order.shipping.state}</p>
                        <p style="margin: 5px 0; color: #666; font-size: 13px;">${order.shipping.country}</p>
                        ${order.shipping.zipCode ? `<p style="margin: 5px 0; color: #666; font-size: 13px;">ZIP: ${order.shipping.zipCode}</p>` : ''}
                      </div>
                    </td>
                  </tr>
                  ` : ''}

                  <!-- Order Items -->
                  <tr>
                    <td style="padding: 0 30px 20px 30px;">
                      <h2 style="color: #D4AF37; margin: 0 0 20px 0; font-size: 20px;">Order Items</h2>
                      <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #f4e5b8; border-radius: 6px; overflow: hidden;">
                        <thead>
                          <tr style="background-color: #000000;">
                            <th style="padding: 12px 8px; text-align: left; color: #D4AF37; font-size: 13px;">Product</th>
                            <th style="padding: 12px 8px; text-align: center; color: #D4AF37; font-size: 13px;">Qty</th>
                            <th style="padding: 12px 8px; text-align: right; color: #D4AF37; font-size: 13px;">Price</th>
                            <th style="padding: 12px 8px; text-align: right; color: #D4AF37; font-size: 13px;">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${productListHTML}
                        </tbody>
                      </table>
                    </td>
                  </tr>

                  <!-- Order Summary -->
                  <tr>
                    <td style="padding: 0 30px 30px 30px;">
                      <table width="100%" cellpadding="8" cellspacing="0">
                        <tr>
                          <td style="text-align: right; color: #666; padding-right: 20px;">Subtotal:</td>
                          <td style="text-align: right; color: #000; font-weight: bold; width: 120px;">$${subtotal.toFixed(2)}</td>
                        </tr>
                        ${discount > 0 ? `
                        <tr>
                          <td style="text-align: right; color: #666; padding-right: 20px;">Discount (${discount}%):</td>
                          <td style="text-align: right; color: #d9534f; font-weight: bold;">-$${discountAmount.toFixed(2)}</td>
                        </tr>
                        ` : ''}
                        <tr>
                          <td style="text-align: right; color: #666; padding-right: 20px;">Tax:</td>
                          <td style="text-align: right; color: #000; font-weight: bold;">$${tax.toFixed(2)}</td>
                        </tr>
                        <tr>
                          <td colspan="2" style="border-top: 2px solid #D4AF37; padding-top: 12px;"></td>
                        </tr>
                        <tr>
                          <td style="text-align: right; color: #D4AF37; font-size: 18px; font-weight: bold; padding-right: 20px;">Total Paid:</td>
                          <td style="text-align: right; color: #D4AF37; font-size: 20px; font-weight: bold;">$${order.total.toFixed(2)}</td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #f9f9f9; padding: 20px 30px; text-align: center; border-top: 2px solid #D4AF37;">
                      <p style="margin: 0; color: #666; font-size: 13px;">This is an automated notification from your Wooden Jug store.</p>
                      <p style="margin: 10px 0 0 0; color: #999; font-size: 12px;">Please process this order promptly.</p>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
      attachments: pdfPath
        ? [
          {
            filename: `Invoice-${order.orderNumber}.pdf`,
            path: pdfPath,
          },
        ]
        : [],
    };

    await transporter.sendMail(adminMailOptions);

    // CUSTOMER EMAIL - confirmation
    const customerMailOptions = {
      from: `"Wooden Jug" <${process.env.MAIL_USER}>`,
      to: order.customer.email,
      subject: `✅ Order Confirmation - #${order.orderNumber}`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f5f5f5;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 20px;">
            <tr>
              <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                  
                  <!-- Header -->
                  <tr>
                    <td style="background-color: #000000; padding: 40px 30px; text-align: center;">
                      <h1 style="margin: 0; color: #D4AF37; font-size: 36px; font-weight: bold;">WOODEN JUG</h1>
                      <p style="margin: 10px 0 0 0; color: #ffffff; font-size: 14px;">Premium Handcrafted Woodwork</p>
                    </td>
                  </tr>

                  <!-- Success Message -->
                  <tr>
  <td align="center" style="padding: 40px 30px; text-align: center;">
    <!-- Circle Wrapper -->
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center">
      <tr>
        <td align="center" style="background-color:#28a745; width:80px; height:80px; border-radius:50%; text-align:center;">
          <span style="color:#fff; font-size:48px; line-height:80px; display:inline-block;">✓</span>
        </td>
      </tr>
    </table>

    <h2 style="margin:20px 0 10px; color:#D4AF37; font-size:28px;">Thank You for Your Order!</h2>
    <p style="margin:0; color:#666; font-size:16px;">Your payment has been successfully processed</p>
  </td>
</tr>


                  <!-- Order Number -->
                  <tr>
                    <td style="padding: 0 30px 30px 30px; text-align: center;">
                      <div style="background-color: #f9f9f9; border: 2px solid #D4AF37; border-radius: 8px; padding: 20px;">
                        <p style="margin: 0 0 5px 0; color: #666; font-size: 14px;">Order Number</p>
                        <p style="margin: 0; color: #000; font-size: 24px; font-weight: bold;">#${order.orderNumber}</p>
                        <p style="margin: 10px 0 0 0; color: #666; font-size: 13px;">${new Date(order.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })}</p>
                      </div>
                    </td>
                  </tr>

                  <!-- Customer Greeting -->
                  <tr>
                    <td style="padding: 0 30px 20px 30px;">
                      <p style="margin: 0; color: #333; font-size: 16px; line-height: 1.6;">
                        Dear <strong>${order.customer.name}</strong>,
                      </p>
                      <p style="margin: 15px 0 0 0; color: #666; font-size: 15px; line-height: 1.6;">
                        We're thrilled to confirm that your order has been received and your payment has been processed successfully. Our artisans will begin crafting your beautiful wooden pieces with the utmost care and attention to detail.
                      </p>
                    </td>
                  </tr>

                  <!-- Order Items -->
                  <tr>
                    <td style="padding: 0 30px 20px 30px;">
                      <h3 style="color: #D4AF37; margin: 0 0 15px 0; font-size: 18px;">Your Order</h3>
                      <table width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #f4e5b8; border-radius: 6px; overflow: hidden;">
                        <thead>
                          <tr style="background-color: #000000;">
                            <th style="padding: 12px 8px; text-align: left; color: #D4AF37; font-size: 13px;">Product</th>
                            <th style="padding: 12px 8px; text-align: center; color: #D4AF37; font-size: 13px;">Qty</th>
                            <th style="padding: 12px 8px; text-align: right; color: #D4AF37; font-size: 13px;">Price</th>
                            <th style="padding: 12px 8px; text-align: right; color: #D4AF37; font-size: 13px;">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${productListHTML}
                        </tbody>
                      </table>
                    </td>
                  </tr>

                  <!-- Order Summary -->
                  <tr>
                    <td style="padding: 0 30px 20px 30px;">
                      <table width="100%" cellpadding="8" cellspacing="0" style="background-color: #f9f9f9; border-radius: 6px; padding: 10px;">
                        <tr>
                          <td style="text-align: right; color: #666; padding-right: 20px;">Subtotal:</td>
                          <td style="text-align: right; color: #000; font-weight: bold; width: 120px;">$${subtotal.toFixed(2)}</td>
                        </tr>
                        ${discount > 0 ? `
                        <tr>
                          <td style="text-align: right; color: #666; padding-right: 20px;">Discount (${discount}%):</td>
                          <td style="text-align: right; color: #28a745; font-weight: bold;">-$${discountAmount.toFixed(2)}</td>
                        </tr>
                        ` : ''}
                        <tr>
                          <td style="text-align: right; color: #666; padding-right: 20px;">Tax:</td>
                          <td style="text-align: right; color: #000; font-weight: bold;">$${tax.toFixed(2)}</td>
                        </tr>
                        <tr style="border-top: 2px solid #D4AF37;">
                          <td style="text-align: right; color: #D4AF37; font-size: 16px; font-weight: bold; padding: 12px 20px 0 0;">Total Paid:</td>
                          <td style="text-align: right; color: #D4AF37; font-size: 18px; font-weight: bold; padding-top: 12px;">$${order.total.toFixed(2)}</td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- Addresses -->
                  <tr>
                    <td style="padding: 0 30px 30px 30px;">
                      <table width="100%" cellpadding="0" cellspacing="0">
                        <tr>
                          <td width="50%" style="vertical-align: top; padding-right: 10px;">
                            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; border-left: 3px solid #D4AF37;">
                              <h4 style="margin: 0 0 10px 0; color: #D4AF37; font-size: 14px;">Billing Address</h4>
                              <p style="margin: 0; color: #666; font-size: 13px; line-height: 1.6;">
                                ${order.billing.street}<br>
                                ${order.billing.city}, ${order.billing.state}<br>
                                ${order.billing.country}
                                ${order.billing.zipCode ? `<br>ZIP: ${order.billing.zipCode}` : ''}
                              </p>
                            </div>
                          </td>
                          ${order.shipping && order.shipping.street ? `
                          <td width="50%" style="vertical-align: top; padding-left: 10px;">
                            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 6px; border-left: 3px solid #D4AF37;">
                              <h4 style="margin: 0 0 10px 0; color: #D4AF37; font-size: 14px;">Shipping Address</h4>
                              <p style="margin: 0; color: #666; font-size: 13px; line-height: 1.6;">
                                ${order.shipping.street}<br>
                                ${order.shipping.city}, ${order.shipping.state}<br>
                                ${order.shipping.country}
                                ${order.shipping.zipCode ? `<br>ZIP: ${order.shipping.zipCode}` : ''}
                              </p>
                            </div>
                          </td>
                          ` : ''}
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <!-- What's Next -->
                  <tr>
                    <td style="padding: 0 30px 30px 30px;">
                      <div style="background-color: #fffbf0; border: 2px solid #D4AF37; border-radius: 8px; padding: 20px;">
                        <h3 style="margin: 0 0 15px 0; color: #D4AF37; font-size: 18px;">📦 What Happens Next?</h3>
                        <ul style="margin: 0; padding-left: 20px; color: #666; font-size: 14px; line-height: 1.8;">
                          <li>Our artisans will carefully handcraft your items</li>
                          <li>Quality inspection before packaging</li>
                          <li>You'll receive a shipping notification with tracking details</li>
                          <li>Estimated delivery: 7-14 business days</li>
                        </ul>
                      </div>
                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #000000; padding: 30px; text-align: center;">
                      <h3 style="margin: 0 0 15px 0; color: #D4AF37; font-size: 18px;">Need Help?</h3>
                      <p style="margin: 0 0 10px 0; color: #ffffff; font-size: 14px;">
                        📧 contact@woodenjug.com<br>
                        📞 +1 (555) 123-4567<br>
                        🌐 www.woodenjug.com
                      </p>
                      <div style="margin: 20px 0 0 0; padding-top: 20px; border-top: 1px solid #333;">
                        <p style="margin: 0; color: #999; font-size: 12px;">
                          © ${new Date().getFullYear()} Wooden Jug. All rights reserved.<br>
                          Premium Handcrafted Woodwork
                        </p>
                      </div>
                    </td>
                  </tr>

                </table>
              </td>
            </tr>
          </table>
        </body>
        </html>
      `,
      attachments: pdfPath
        ? [
          {
            filename: `Invoice-${order.orderNumber}.pdf`,
            path: pdfPath,
          },
        ]
        : [],
    };

    await transporter.sendMail(customerMailOptions);

    console.log(`✅ Order emails sent successfully for order #${order.orderNumber}`);
    return true;
  } catch (err) {
    console.error("❌ Email send error:", err);
    return false;
  }
};