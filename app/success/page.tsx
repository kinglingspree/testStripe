"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

export default function SuccessPage() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const [message, setMessage] = useState(
    "Payment Successful. Thank you for your purchase!"
  );

  useEffect(() => {
    // Optional: fetch session details from Stripe server-side if needed
    // For now we only display a simple confirmation
    if (!sessionId) {
      setMessage("Payment Successful.");
    }
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md text-center">
        <h1 className="text-2xl font-bold mb-4">Payment Successful</h1>
      </div>
    </div>
  );
}
