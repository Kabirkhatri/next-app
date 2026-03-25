import { NextResponse } from 'next/server';
import { Cashfree, CFEnvironment } from "cashfree-pg";

const cashfree = new Cashfree(
  CFEnvironment.PRODUCTION,
  process.env.NEXT_PUBLIC_CASHFREE_APP_ID!,
  process.env.CASHFREE_SECRET_KEY!
);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items, customerDetails } = body;

    // Calculate total amount
    const totalAmount = items.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

    if (totalAmount <= 0) {
      return NextResponse.json({ message: "Invalid amount" }, { status: 400 });
    }

    const orderId = `ORDER_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

    const request = {
      order_amount: totalAmount,
      order_currency: "INR",
      order_id: orderId,
      customer_details: {
        customer_id: `CUST_${Date.now()}`,
        customer_phone: customerDetails.phone,
        customer_name: customerDetails.name,
        customer_email: customerDetails.email,
      },
      order_meta: {
        return_url: `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/checkout/verify?order_id={order_id}`,
      }
    };

    const response = await cashfree.PGCreateOrder(request);
    
    return NextResponse.json(response.data);
  } catch (error: any) {
    console.error("Cashfree Create Order Error:", error.response?.data || error.message);
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
