"use client";
import { Spin } from "antd";
import { Check } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Img3 from "../product/img3.jpg";

export type OrderInfoType = {
  token: string;
  amount: string;
  currencyCode: string;
  checkoutStatus: string;
  timestamp: string;
  shiptoname: string;
  shiptoaddress: string;
  shiptophonenum: string;
  paymentMethod?: string;
};

export default function OrderPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [orderInfo, setOrderInfo] = useState<OrderInfoType>();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOrderInfo();
  }, []);

  const fetchOrderInfo = async () => {
    try {
      setLoading(true);
      
      // Handle Stripe Embedded Checkout return
      const stripeSessionId = searchParams.get("session_id");
      if (stripeSessionId) {
        const res = await fetch('/api/stripe/retrieve-checkout-session', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id: stripeSessionId }),
        });
        if (!res.ok) {
          throw new Error('Failed to retrieve Stripe session');
        }
        const data = await res.json();
        const session = data.session;

        const result: OrderInfoType = {
          token: session.id,
          amount: session.amount_total ? String((session.amount_total / 100).toFixed(2)) : '',
          currencyCode: session.currency || 'USD',
          checkoutStatus: session.status || 'complete',
          timestamp: new Date().toISOString(),
          shiptoname: session.customer_details?.name || 'Customer',
          shiptoaddress:
            session.customer_details?.address?.line1 ||
            session.customer_details?.address?.city ||
            'none address',
          shiptophonenum: session.customer_details?.phone || '',
          paymentMethod: 'Stripe',
        };
        setOrderInfo(result);
        setLoading(false);
        return;
      }

      // Check if this is a Google Pay transaction
      const googlePayToken = searchParams.get("googlePayToken");
      const amount = searchParams.get("amount");
      
      if (googlePayToken && amount) {
        // Handle Google Pay payment
        const result: OrderInfoType = {
          token: `GP-${Date.now()}`,
          amount: amount,
          currencyCode: "USD",
          checkoutStatus: "COMPLETED",
          timestamp: new Date().toISOString(),
          shiptoname: searchParams.get("name") || "Test Customer",
          shiptoaddress: searchParams.get("address") || "123 Test Street",
          shiptophonenum: "",
          paymentMethod: "Google Pay"
        };
        setOrderInfo(result);
        setLoading(false);
        return;
      }
      
      // Handle PayPal payment
      const token = searchParams.get("token");
      if (!token) {
        throw new Error("Payment token is missing");
      }
      
      const formData = new FormData();
      formData.append("TOKEN", token);

      const captureResponse = await fetch("/api/nvpserver/doCapture", {
        method: "POST",
        body: formData,
      });

      if (!captureResponse.ok) {
        throw new Error("Network response was not ok when do capture");
      }

      const response = await fetch("/api/nvpserver/getorder", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Network response was not ok when do query order");
      }

      const data = await response.text();
      const parsedData = new URLSearchParams(data);

      if (parsedData.get("ACK") === "Success") {
        const result: any = {
          token: parsedData.get("TOKEN") || "",
          amount: parsedData.get("AMT") || "",
          currencyCode: parsedData.get("CURRENCYCODE") || "",
          checkoutStatus: parsedData.get("CHECKOUTSTATUS") || "",
          timestamp: parsedData.get("TIMESTAMP") || "N/A",
          shiptoname: parsedData.get("SHIPTONAME") || "", // 收货人
          shiptoaddress: parsedData.get("SHIPTOSTREET") || "none address",
          paymentMethod: "PayPal"
        };
        setOrderInfo(result);
      } else {
        throw new Error("Failed to query order");
      }
    } catch (e) {
      console.error("Error querying order:", e);
    } finally {
      setLoading(false);
    }
  };

  const fetchRefund = async () => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("TOKEN", orderInfo?.token || "");

      const response = await fetch("/api/nvpserver/refund", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Network response was not ok when do refund");
      }

      const data = await response.text();
      const parsedData = new URLSearchParams(data);

      if (parsedData.get("ACK") === "Success") {
        const result: Record<string, string> = {
          token: orderInfo?.token || "",
          refundTxnID: parsedData.get("REFUNDTRANSACTIONID") || "",
        };

        const params = JSON.stringify(result);
        const encodedObject = encodeURIComponent(params);
        router.push(`/refund?data=${encodedObject}`);
      } else {
        throw new Error("Failed to query order. Error:" + parsedData.get("L_LONGMESSAGE0"));
      }
    } catch (e) {
      console.error("Error:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-[#EAEDED]'>
      <Spin spinning={loading}>
        <main className='container mx-auto py-4 px-4 w-3/4'>
          <div className='bg-white p-6 rounded-lg shadow-sm mb-4'>
            <div className='flex items-start gap-4 border-b pb-6 mb-6'>
              <div className='w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0'>
                <Check className='h-6 w-6 text-green-600' />
              </div>
              <div>
                <h1 className='text-2xl font-bold text-green-600 mb-1'>Order Confirmed</h1>
                <p className='text-gray-600'>Thank you for your purchase. Your order has been confirmed and will be processed shortly.</p>
              </div>
            </div>

            <div className='grid md:grid-cols-2 gap-6'>
              <div>
                <h2 className='text-lg font-bold mb-4'>Order Details</h2>
                <div className='space-y-3 text-sm'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Order Number:</span>
                    <span className='font-medium'>{orderInfo?.token}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Order Date:</span>
                    <span>{orderInfo?.timestamp}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Total Amount:</span>
                    <span>US$ {orderInfo?.amount}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Payment Method:</span>
                    <span>{orderInfo?.paymentMethod || 'PayPal'}</span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className='text-lg font-bold mb-4'>Shipping Information</h2>
                <div className='space-y-3 text-sm'>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Recipient Name:</span>
                    <span>{orderInfo?.shiptoname}</span>
                  </div>
                  <div className='flex justify-between'>
                    <span className='text-gray-600'>Shipping Address:</span>
                    <span>{orderInfo?.shiptoaddress}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='bg-white p-6 rounded-lg shadow-sm mb-4'>
            <h2 className='text-lg font-bold mb-4'>Order Content</h2>
            <div className='border rounded-lg'>
              <div className='flex items-center gap-4 p-4 border-b'>
                <div className='w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0'>
                  <Image src={Img3} alt='Product image' className='w-full h-full object-cover' />
                </div>
                <div className='flex-1'>
                  <h3 className='font-medium mb-1'>Personalized Kitchen Cleaning Cloths, a set of 5 cute cloths measuring approximately 11.8 inches (about 30 cm)</h3>
                  <p className='text-sm text-gray-600 mb-1'>Quantity: 1</p>
                  <p className='text-sm text-gray-600'>Seller: Run Tong Jiezi Business Co., Ltd.</p>
                </div>
                <div className='text-right'>
                  <div className='font-medium'>US$ {orderInfo?.amount}</div>
                  <button onClick={fetchRefund} className='font-bold text-sm text-blue-600 hover:underline mt-2'>
                    Return & Refund
                  </button>
                </div>
              </div>
              <div className='p-4 bg-gray-50'>
                <div className='flex justify-between text-sm mb-2'>
                  <span className='text-gray-600'>Item Total:</span>
                  <span>US$ {orderInfo?.amount}</span>
                </div>
                <div className='flex justify-between text-sm mb-2'>
                  <span className='text-gray-600'>Shipping Fee:</span>
                  <span>US$ 0.00</span>
                </div>
                <div className='flex justify-between text-sm mb-2'>
                  <span className='text-gray-600'>Discount:</span>
                  <span>-US$ 0.00</span>
                </div>
                <div className='flex justify-between font-medium pt-2 border-t'>
                  <span>Total Amount:</span>
                  <span>US$ {orderInfo?.amount}</span>
                </div>
              </div>
            </div>
          </div>

          <div className='flex gap-4 justify-end'>
            <button
              onClick={() => router.push("/product")}
              className='px-6 py-2 text-sm bg-[#FFD814] rounded-lg hover:bg-[#F7CA00]'>
              Back to Shopping
            </button>
          </div>
        </main>
      </Spin>
    </div>
  );
}