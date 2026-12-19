import { NextResponse } from "next/server";

/**
 * Razorpay Order Creation Endpoint (Scaffold Only)
 * Intentionally disabled until RAZORPAY_KEY_SECRET and NEXT_PUBLIC_RAZORPAY_KEY_ID
 * are configured and server-side signature verification is implemented.
 */
export async function POST() {
  const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  if (!keyId || !keySecret) {
    return NextResponse.json(
      {
        ok: false,
        enabled: false,
        error:
          "Razorpay payment gateway is disabled until NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET are configured on the server.",
      },
      { status: 501 }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      enabled: false,
      error:
        "Implement official Razorpay Orders API creation & HMAC SHA-256 signature verification here before accepting live payments.",
    },
    { status: 501 }
  );
}
