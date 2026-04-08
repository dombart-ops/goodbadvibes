import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const STRIPE_SECRET = process.env.STRIPE_SECRET_KEY;

  if (!STRIPE_SECRET) {
    return NextResponse.json(
      { error: "Stripe not configured" },
      { status: 500 }
    );
  }

  try {
    const { items } = await request.json();

    // Build Stripe line items from cart
    const lineItems = items.map(
      (item: { name: string; price: number; quantity: number }) => ({
        price_data: {
          currency: "usd",
          product_data: { name: item.name },
          unit_amount: Math.round(item.price * 100),
        },
        quantity: item.quantity,
      })
    );

    // Create Stripe checkout session
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${STRIPE_SECRET}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        "payment_method_types[0]": "card",
        mode: "payment",
        success_url: `${process.env.NEXT_PUBLIC_URL || "https://goodbadvibes.com"}/checkout/success`,
        cancel_url: `${process.env.NEXT_PUBLIC_URL || "https://goodbadvibes.com"}/cart`,
        ...Object.fromEntries(
          lineItems.flatMap(
            (item: Record<string, unknown>, i: number) =>
              Object.entries(item).flatMap(([k, v]) => {
                if (typeof v === "object" && v !== null) {
                  return Object.entries(v as Record<string, unknown>).flatMap(([k2, v2]) => {
                    if (typeof v2 === "object" && v2 !== null) {
                      return Object.entries(v2 as Record<string, unknown>).map(
                        ([k3, v3]) => [
                          `line_items[${i}][${k}][${k2}][${k3}]`,
                          String(v3),
                        ]
                      );
                    }
                    return [[`line_items[${i}][${k}][${k2}]`, String(v2)]];
                  });
                }
                return [[`line_items[${i}][${k}]`, String(v)]];
              })
          )
        ),
      }),
    });

    const session = await res.json();
    return NextResponse.json({ url: session.url });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create checkout session" },
      { status: 500 }
    );
  }
}
