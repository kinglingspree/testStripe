import { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { Spin } from "antd";
import { loadStripe } from "@stripe/stripe-js";
import {
  Elements,
  PaymentElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";
import { useRouter } from "next/navigation";

const CHECKOUT_URL = "https://www.sandbox.paypal.com/checkoutnow?token=";

// 初始化 Stripe
const stripePromise = loadStripe(
  process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
);

// 类型定义
interface GooglePayCheckoutProps {
  price: string;
  onSuccess: (data: {
    paymentIntentId: string;
    amount: string;
    status: string;
  }) => void;
  onError: (message: string) => void;
}

// Google Pay 组件（使用 PaymentElement）
function GooglePayCheckout({
  price,
  onSuccess,
  onError,
}: GooglePayCheckoutProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);

    try {
      if (!stripe || !elements) {
        throw new Error("Stripe not initialized");
      }

      // 确认支付 - 使用传入的 client secret，因为在 Elements 组件中已经提供了
      const result = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: `${window.location.origin}/order?googlePayToken=${Date.now()}&amount=${price}`,
        },
        redirect: "always",
      });

      if (result.error) {
        onError(result.error.message || "Payment failed");
      } else {
        // 支付成功，跳转到订单页面
        onSuccess({
          paymentIntentId: Date.now().toString(),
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
    <form onSubmit={handleSubmit} className="mt-2">
      <PaymentElement
        options={{
          layout: "tabs",
          paymentMethodOrder: ["google_pay", "card"],
        }}
      />
      <button
        type="submit"
        disabled={!stripe || isLoading}
        className="w-full bg-black hover:bg-gray-800 text-white font-medium p-3 rounded-full text-sm mt-2 disabled:opacity-50"
      >
        {isLoading ? "Processing..." : "Pay with Google Pay / Card"}
      </button>
      {isLoading && (
        <div className="flex items-center justify-center mt-2">
          <Spin size="small" />
          <span className="ml-2 text-sm text-gray-600">
            Processing payment...
          </span>
        </div>
      )}
    </form>
  );
}

export default function ProductPurchase() {
  const [price, setPrice] = useState("9.99");
  const [loading, setLoading] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [googlePayLoading, setGooglePayLoading] = useState(false);
  const router = useRouter();

  // 创建 PaymentIntent 的 client secret
  useEffect(() => {
    const createPaymentIntent = async () => {
      try {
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

        if (response.ok) {
          const { clientSecret } = await response.json();
          setClientSecret(clientSecret);
        }
      } catch (error: any) {
        console.error("Error creating payment intent:", error);
        setPaymentError("Failed to initialize payment. Please try again.");
      }
    };

    if (parseFloat(price) > 0) {
      createPaymentIntent();
    }
  }, [price]);

  const onPay = async () => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("AMT", price);
      const response = await fetch("/api/nvpserver/createorder", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.text();
      const parsedData = new URLSearchParams(data);

      if (parsedData.get("ACK") !== "Success") {
        throw new Error("create order error");
      }
      const orderToken = parsedData.get("TOKEN") || "";

      window.open(CHECKOUT_URL + orderToken, "_self");
    } catch (error: any) {
      console.error("Error creating order:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGooglePaySuccess = (paymentData: {
    paymentIntentId: string;
    amount: string;
    status: string;
  }) => {
    // 支付成功后跳转到订单页面
    router.push(
      `/order?googlePayToken=${paymentData.paymentIntentId}&amount=${paymentData.amount}`
    );
  };

  const handleGooglePayError = (errorMessage: string) => {
    setPaymentError(errorMessage);
  };

  return (
    <div className="w-[280px] ml-6">
      <div className="border rounded-lg p-4 sticky top-4">
        <div className="flex items-baseline mb-1">
          <span className="text-base text-[#B12704]">US$</span>
          <input
            type="text"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="text-2xl text-[#B12704] bg-transparent border-none outline-none w-20"
          />
        </div>

        <div className="text-sm mb-2">
          <div className="text-blue-600 hover:text-orange-700 hover:underline cursor-pointer mb-1">
            Free international shipping
          </div>
          <div className="flex items-center text-blue-600 hover:text-orange-700 hover:underline cursor-pointer">
            <span>
              Ships to China with no import fees and US$11.55 delivery fee
            </span>
            <ChevronDown className="h-4 w-4 ml-1" />
          </div>
        </div>

        <div className="mb-4">
          <div className="font-medium mb-1">
            Delivered by February 14th, Friday
          </div>
          <div className="text-sm flex items-center text-blue-600 hover:text-orange-700 hover:underline cursor-pointer">
            <span>Deliver to China</span>
            <ChevronDown className="h-4 w-4 ml-1" />
          </div>
        </div>

        <div className="text-[#007600] text-lg mb-2">In stock</div>

        <div className="mb-4">
          <div className="flex items-center mb-2">
            <span className="text-sm mr-2">Quantity:</span>
            <select className="border rounded px-2 py-1 bg-[#F0F2F2]">
              <option>1</option>
            </select>
          </div>

          <Spin spinning={loading}>
            <button
              onClick={onPay}
              className="w-full bg-[#FFA41C] hover:bg-[#FF8F00] text-black font-medium p-3 rounded-full text-sm mb-2"
            >
              Buy Now with PayPal
            </button>
          </Spin>

          {/* Stripe Google Pay with PaymentElement - renders Google Pay, Apple Pay, and Card options */}
          {clientSecret && (
            <Elements stripe={stripePromise} options={{ clientSecret }}>
              <GooglePayCheckout
                price={price}
                onSuccess={handleGooglePaySuccess}
                onError={handleGooglePayError}
              />
            </Elements>
          )}

          {paymentError && (
            <div className="text-red-500 text-xs mt-1">{paymentError}</div>
          )}
        </div>

        <div className="text-sm space-y-2 border-t pt-4">
          <div className="flex justify-between">
            <span>Shipping from</span>
            <span>Amazon</span>
          </div>
          <div className="flex justify-between">
            <span>Sold by</span>
            <span className="text-blue-600 hover:text-orange-700 hover:underline cursor-pointer">
              Shenzhen Unknown Business Co., Ltd.
            </span>
          </div>
          <div className="flex justify-between">
            <span>Returns</span>
            <span className="text-blue-600 hover:text-orange-700 hover:underline cursor-pointer">
              30-day refund/exchange
            </span>
          </div>
          <div className="flex justify-between">
            <span>Payment</span>
            <span className="text-blue-600 hover:text-orange-700 hover:underline cursor-pointer">
              Secure transaction
            </span>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center">
            <input type="checkbox" className="rounded mr-2" />
            <span className="text-sm">Add gift receipt for easy returns</span>
          </div>
        </div>

        <div className="mt-4">
          <input
            type="text"
            placeholder="Add to list"
            className="w-full border rounded p-2 text-sm"
          />
        </div>
      </div>
    </div>
  );
}
