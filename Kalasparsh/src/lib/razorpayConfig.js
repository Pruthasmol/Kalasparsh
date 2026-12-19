/**
 * Razorpay readiness configuration.
 * Paid event checkout remains intentionally disabled until valid Razorpay
 * public/secret credentials and a verified backend order route are configured.
 */

export const isRazorpayPublicConfigured = Boolean(
  process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID &&
    !process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID.includes("your_key")
);

export function getRazorpayClientStatus() {
  return {
    enabled: false, // Must remain disabled until backend order & signature verification are active
    publicKeyPresent: isRazorpayPublicConfigured,
    message:
      "Online payment processing is currently disabled. Configure Razorpay API credentials and server-side order verification before accepting paid registrations.",
  };
}
