import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items, customerDetails } = body;

    const totalAmount = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

    if (totalAmount <= 0) {
      return NextResponse.json({ message: "Invalid amount" }, { status: 400 });
    }

    const orderId = `ORDER_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

    const payload = {
      order_amount: totalAmount,
      order_currency: "INR",
      order_id: orderId,
      customer_details: {
        customer_id: `CUST_${Date.now()}`,
        customer_phone: customerDetails.phone || "9999999999",
        customer_name: customerDetails.name || "Customer",
        customer_email: customerDetails.email || "test@example.com",
      },
      order_meta: {
        return_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/checkout/verify?order_id={order_id}`,
      }
    };

    const response = await fetch("https://api.cashfree.com/pg/orders", {
      method: "POST",
      headers: {
        "x-client-id": process.env.NEXT_PUBLIC_CASHFREE_APP_ID || "",
        "x-client-secret": process.env.CASHFREE_SECRET_KEY || "",
        "x-api-version": "2023-08-01",
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Cashfree API Native Failure:", data);
      throw new Error(data.message || "Failed to initialize native Cashfree session");
    }
    
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Cashfree Create Order Error:", error);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
