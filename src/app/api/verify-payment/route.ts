import { NextResponse } from 'next/server';
import { Cashfree, CFEnvironment } from "cashfree-pg";
import { sendOrderConfirmationEmail } from "@/lib/mailer";

const cashfree = new Cashfree(
  CFEnvironment.PRODUCTION,
  process.env.NEXT_PUBLIC_CASHFREE_APP_ID!,
  process.env.CASHFREE_SECRET_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { orderId } = body;

    if (!orderId) {
      return NextResponse.json({ message: "Order ID is required" }, { status: 400 });
    }

    const response = await cashfree.PGOrderFetchPayments(orderId);
    
    // Check if any payment is "SUCCESS"
    const payments = response.data;
    const isSuccess = payments.some((payment: any) => payment.payment_status === "SUCCESS");

    // Also get order details directly to send email securely via server context
    const orderResponse = await cashfree.PGFetchOrder(orderId);

    if (isSuccess) {
      // Dispatch email confirmation using SMTP mapping
      await sendOrderConfirmationEmail(orderResponse.data);

      return NextResponse.json({ status: "SUCCESS", message: "Payment verified successfully", order: orderResponse.data });
    }

    return NextResponse.json({ status: "FAILED", message: "Payment not verified" }, { status: 400 });
  } catch (error: any) {
    console.error("Cashfree Verify Payment Error:", error.response?.data || error.message);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
