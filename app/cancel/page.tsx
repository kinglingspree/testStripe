'use client';

export default function CancelPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md text-center">
        <h1 className="text-2xl font-bold mb-4">Payment Canceled</h1>
        <p className="text-gray-700">Your payment was canceled. You can try again anytime.</p>
      </div>
    </div>
  );
}