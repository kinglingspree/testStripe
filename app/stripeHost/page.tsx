"use client";

import { useEffect, useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import {
  EmbeddedCheckoutProvider,
  EmbeddedCheckout,
} from "@stripe/react-stripe-js";

const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

export default function StripeHostPage() {
  const [amount, setAmount] = useState("9.99");
  const [error, setError] = useState<string | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [debugInfo, setDebugInfo] = useState<any>(null);

  useEffect(() => {
    const createEmbeddedSession = async () => {
      try {
        setError(null);
        setClientSecret(null);
        const res = await fetch("/api/stripe/create-checkout-session", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            amount: parseFloat(amount),
            currency: "usd",
            embedded: true,
          }),
        });
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.error || "Failed to create embedded session");
        }
        const data = await res.json();
        setClientSecret(data.clientSecret);
        setSessionId(data.id);
      } catch (e: any) {
        setError(e.message || "Failed to initialize embedded checkout");
      }
    };

    if (parseFloat(amount) > 0) {
      createEmbeddedSession();
    }
  }, [amount]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Stripe Embedded Checkout
        </h1>

        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-medium mb-2">
            Amount (USD)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.01"
            min="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="w-full">
          {clientSecret ? (
            <EmbeddedCheckoutProvider
              stripe={stripePromise}
              options={{ clientSecret }}
            >
              <div className="border rounded-md">
                <EmbeddedCheckout />
              </div>
            </EmbeddedCheckoutProvider>
          ) : (
            <button
              disabled
              className="w-full bg-gray-300 text-gray-600 py-2 px-4 rounded-md"
            >
              Initializing Embedded Checkout…
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
