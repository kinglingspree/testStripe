import nvpServer from '@/lib/nvp/nvp';

import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const amt = formData.get('AMT');

    const data = await nvpServer.createOrder(Number(amt));
    return new NextResponse(data, {
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  } catch (error: any) {
    console.error('Failed to Invoke Method GetExpressCheckoutDetails:', error);
    return new NextResponse(`ACK=Failure&ErrorMsg=${error.message}`, {
      headers: {
        'Content-Type': 'text/plain',
      },
    });
  }
}
