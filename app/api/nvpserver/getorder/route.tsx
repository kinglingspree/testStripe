import nvpServer from '@/lib/nvp/nvp';

import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const token = formData.get('TOKEN');

    const data = await nvpServer.getOrder(token as string);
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
