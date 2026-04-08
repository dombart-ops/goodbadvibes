import { NextResponse } from "next/server";

const PRINTFUL_API = "https://api.printful.com";
const TOKEN = process.env.PRINTFUL_API_TOKEN_HUB;

export async function GET() {
  if (!TOKEN) {
    return NextResponse.json(
      { error: "Printful API token not configured" },
      { status: 500 }
    );
  }

  try {
    const res = await fetch(`${PRINTFUL_API}/store/products`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch products from Printful" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!TOKEN) {
    return NextResponse.json(
      { error: "Printful API token not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();

    // Upload design file
    const fileRes = await fetch(`${PRINTFUL_API}/files`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ url: body.designUrl }),
    });
    const fileData = await fileRes.json();

    // Create sync product
    const productRes = await fetch(`${PRINTFUL_API}/store/products`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sync_product: {
          name: body.name,
          thumbnail: body.designUrl,
        },
        sync_variants: body.variants,
      }),
    });
    const productData = await productRes.json();

    return NextResponse.json({
      file: fileData,
      product: productData,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}
