import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    switch (body.type) {
      case "package_shipped":
        // TODO: Send shipping notification to customer
        console.log("Package shipped:", body.data);
        break;

      case "order_failed":
        // TODO: Alert admin, notify customer
        console.error("Order failed:", body.data);
        break;

      case "order_created":
        console.log("Order created:", body.data);
        break;

      default:
        console.log("Unhandled Printful webhook:", body.type);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}
