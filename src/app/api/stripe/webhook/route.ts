import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.text();
    // TODO: Verify Stripe webhook signature with STRIPE_WEBHOOK_SECRET
    const event = JSON.parse(body);

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object;
        console.log("Payment completed:", session.id);

        // TODO: Create Printful order
        // POST /orders to Printful API with:
        // - recipient address from Stripe session
        // - line items from cart data
        // - shipping method
        break;
      }

      case "payment_intent.payment_failed": {
        console.error("Payment failed:", event.data.object.id);
        break;
      }

      default:
        console.log("Unhandled Stripe event:", event.type);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
