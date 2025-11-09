import { NextRequest } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);

export async function POST(request: NextRequest) {
  try {
    const {
      amount = 9.99,
      currency = "usd",
      embedded = false,
    } = await request.json();
    // Determine the base URL for redirects. Prefer an explicit env override.
    const envBase = process.env.NEXT_PUBLIC_BASE_URL;
    const originFromRequest = new URL(request.url).origin;
    const baseUrl = envBase && envBase.length > 0 ? envBase : originFromRequest;

    if (embedded) {
      // Create Embedded Checkout session
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        ui_mode: "embedded",
        line_items: [
          {
            price_data: {
              currency,
              product_data: { name: "Demo Product" },
              unit_amount: Math.round(Number(amount) * 100),
            },
            quantity: 1,
          },
        ],
        return_url: `${baseUrl}/order?session_id={CHECKOUT_SESSION_ID}`,
      });

      return new Response(
        JSON.stringify({ id: session.id, clientSecret: session.client_secret }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } else {
      // Create Stripe Checkout Session (Hosted)
      const session = await stripe.checkout.sessions.create({
        mode: "payment",
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency,
              product_data: { name: "Demo Product" },
              unit_amount: Math.round(Number(amount) * 100),
            },
            quantity: 1,
          },
        ],
        success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${baseUrl}/cancel`,
      });

      return new Response(
        JSON.stringify({ id: session.id, url: session.url }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    }
  } catch (error: any) {
    console.error("Error creating checkout session:", error);
    return new Response(
      JSON.stringify({
        error: error.message || "Failed to create checkout session",
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
