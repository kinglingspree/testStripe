'use client';

import { useState, useEffect } from 'react';
import { loadStripe, Stripe } from '@stripe/stripe-js';
import {
  Elements,
  ExpressCheckoutElement,
  useElements,
  useStripe,
} from '@stripe/react-stripe-js';
import { useRouter } from 'next/navigation';

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

interface GooglePayCheckoutProps {
  price: string;
  onSuccess: (data: {
    paymentIntentId: string;
    amount: string;
    status: string;
  }) => void;
  onError: (message: string) => void;
}

// Google Pay component (using ExpressCheckoutElement)
function GooglePayComponent({ price, onSuccess, onError }: GooglePayCheckoutProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = (event: any) => {
  // Configure payment details
    event.resolve({
      lineItems: [
        {
          name: 'Test Product',
      amount: Math.round(parseFloat(price) * 100), // in cents
        }
      ],
  emailRequired: true,
  shippingAddressRequired: false,
  billingAddressRequired: true,
    });
  };

  const handleConfirm = async (event: any) => {
    setIsLoading(true);
    try {
  // Create PaymentIntent
      const response = await fetch("/api/stripe/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: parseFloat(price),
          currency: "usd",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create payment intent");
      }

      const { clientSecret, paymentIntentId } = await response.json();

  // Confirm payment
      const result = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/order?googlePayToken=${paymentIntentId}&amount=${price}`,
        },
      });

      if (result.error) {
        onError(result.error.message || "Payment failed");
      } else {
  // Payment succeeded, redirect to order page
        onSuccess({
          paymentIntentId: paymentIntentId,
          amount: price,
          status: "succeeded",
        });
      }
    } catch (error: any) {
      onError(error.message || "Payment failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-4">
      <ExpressCheckoutElement
        options={{
          buttonType: {
            googlePay: 'buy',
          },
          buttonTheme: {
            googlePay: 'black',
          },
          buttonHeight: 48,
          layout: {
            maxRows: 1,
            maxColumns: 1,
            overflow: 'auto',
          },
          wallets: {
            googlePay: 'always',
            applePay: 'never', // 禁用 Apple Pay
          },
          paymentMethodOrder: ['google_pay'], // 只显示 Google Pay
        }}
        onClick={handleClick}
        onConfirm={handleConfirm}
      />
      {isLoading && (
        <div className="mt-2 text-center">
          <p className="text-gray-600">Processing payment...</p>
        </div>
      )}
    </div>
  );
}

function GooglePayTestPageContent() {
  const [price, setPrice] = useState("9.99");
  const [paymentError, setPaymentError] = useState("");
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const router = useRouter();

  // Create PaymentIntent and get client secret
  useEffect(() => {
    const createPaymentIntent = async () => {
      try {
  // Check if Stripe key is configured
        if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
          throw new Error("Stripe publishable key is not configured");
        }

        const response = await fetch("/api/stripe/create-payment-intent", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            amount: parseFloat(price),
            currency: "usd",
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to create payment intent");
        }

        const { clientSecret } = await response.json();
        setClientSecret(clientSecret);
      } catch (error: any) {
        console.error("Error creating payment intent:", error);
        setPaymentError(error.message || "Failed to initialize payment. Please check your Stripe configuration.");
      }
    };

    if (parseFloat(price) > 0) {
      createPaymentIntent();
    }
  }, [price]);

  const handleGooglePaySuccess = (paymentData: {
    paymentIntentId: string;
    amount: string;
    status: string;
  }) => {
    setPaymentSuccess(true);
  // Redirect to order page after successful payment
    router.push(
      `/order?googlePayToken=${paymentData.paymentIntentId}&amount=${paymentData.amount}`
    );
  };

  const handleGooglePayError = (errorMessage: string) => {
    setPaymentError(errorMessage);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
  <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">Google Pay Test Page</h1>
        
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-medium mb-2">
            Amount (USD)
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            step="0.01"
            min="0.01"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="mb-4">
          {clientSecret ? (
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <GooglePayComponent
                price={price}
                onSuccess={handleGooglePaySuccess}
                onError={handleGooglePayError}
              />
            </Elements>
          ) : paymentError ? (
            <div className="text-center py-4">
              <p className="text-red-600">Payment configuration error: {paymentError}</p>
              <p className="text-sm text-gray-500 mt-2">Please ensure your Stripe keys are correctly configured in .env.local</p>
            </div>
          ) : (
            <div className="text-center py-4">
              <p className="text-gray-600">Loading payment options...</p>
            </div>
          )}
        </div>

        {paymentError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {paymentError}
          </div>
        )}

        {paymentSuccess && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            Payment successful!
          </div>
        )}

        <div className="text-sm text-gray-600 mt-6">
          <p className="mb-2">Note:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>This page only shows the Google Pay button</li>
            <li>Google Pay requires an HTTPS environment to display</li>
            <li>In local development with HTTP, only other payment methods may be shown</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function GooglePayTestPage() {
  return <GooglePayTestPageContent />;
}