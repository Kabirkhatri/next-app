import nodemailer from "nodemailer";

export async function sendOrderConfirmationEmail(order: any) {
  // If no SMTP credentials exist, safely mock the email execution
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.log("\n==========================================");
    console.log("💳 PAYMENT SUCCESS EMAIL MOCKED 💳");
    console.log("Customer:", order.customer_details.customer_name);
    console.log("Email:", order.customer_details.customer_email);
    console.log("Amount:", order.order_amount);
    console.log("Order ID:", order.order_id);
    console.log("\n[To send real emails, add SMTP_USER and SMTP_PASS to .env.local]");
    console.log("==========================================\n");
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: process.env.SMTP_FROM || '"Askdigi" <hello@askdigi.in>',
      to: order.customer_details.customer_email,
      subject: `Order Confirmation - ${order.order_id}`,
      html: `
        <div style="font-family: sans-serif; padding: 40px; background-color: #f8fafc; color: #0f172a;">
          <div style="max-w: 600px; margin: 0 auto; background: white; padding: 40px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);">
            <h2 style="color: #424da1; font-family: Georgia, serif; margin-bottom: 24px;">Thank you for your order, ${order.customer_details.customer_name}!</h2>
            <p style="font-size: 16px; line-height: 1.6;">We have successfully received your payment of <strong>₹${order.order_amount}</strong>.</p>
            <div style="background-color: #f1f5f9; padding: 16px; border-radius: 8px; margin: 24px 0;">
              <p style="margin: 0; font-family: monospace;"><strong>Order ID:</strong> ${order.order_id}</p>
            </div>
            <p style="font-size: 16px; line-height: 1.6;">Our team evaluates all premium requests and will reach out to you shortly to begin the onboarding process and discuss your vision.</p>
            <br/>
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 24px 0;" />
            <p style="color: #64748b; font-size: 14px;">Best regards,<br/><strong>The Askdigi Executive Team</strong></p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Email successfully dispatched for order ${order.order_id}`);
  } catch (error) {
    console.error("Failed to send order confirmation email:", error);
  }
}
