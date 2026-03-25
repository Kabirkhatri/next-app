import { NextResponse } from 'next/server';
import { sendOrderConfirmationEmail } from "@/lib/mailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { orderId } = body;

    if (!orderId) {
      return NextResponse.json({ message: "Order ID is required" }, { status: 400 });
    }

    const paymentsResponse = await fetch(`https://api.cashfree.com/pg/orders/${orderId}/payments`, {
      method: "GET",
      headers: {
        "x-client-id": process.env.NEXT_PUBLIC_CASHFREE_APP_ID || "",
        "x-client-secret": process.env.CASHFREE_SECRET_KEY || "",
        "x-api-version": "2023-08-01",
        "Accept": "application/json"
      }
    });
    
    const paymentsData = await paymentsResponse.json();

    if (!paymentsResponse.ok) {
      throw new Error(paymentsData.message || "Failed to fetch native payments");
    }

    // Determine if array indicates any success
    const isSuccess = Array.isArray(paymentsData) && paymentsData.some((p: any) => p.payment_status === "SUCCESS");

    // Fetch master order
    const orderResponse = await fetch(`https://api.cashfree.com/pg/orders/${orderId}`, {
      method: "GET",
      headers: {
        "x-client-id": process.env.NEXT_PUBLIC_CASHFREE_APP_ID || "",
        "x-client-secret": process.env.CASHFREE_SECRET_KEY || "",
        "x-api-version": "2023-08-01",
        "Accept": "application/json"
      }
    });

    const orderData = await orderResponse.json();

    if (isSuccess) {
      await sendOrderConfirmationEmail(orderData);
      return NextResponse.json({ status: "SUCCESS", message: "Payment verified successfully", order: orderData });
    }

    return NextResponse.json({ status: "FAILED", message: "Payment not verified" }, { status: 400 });
  } catch (error: any) {
    console.error("Cashfree Native Verify Payment Error:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
