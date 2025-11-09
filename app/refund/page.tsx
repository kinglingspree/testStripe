"use client";

import { ArrowLeft, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import Img3 from "../product/img3.jpg";

export default function RefundPage() {
  const searchParams = useSearchParams();
  const refundInfoStr = searchParams.get("data");
  const refundInfo = refundInfoStr ? JSON.parse(decodeURIComponent(refundInfoStr)) : null;

  console.log(refundInfo);

  useEffect(() => {}, [searchParams]);

  return (
    <div className='min-h-screen bg-[#EAEDED]'>
      <main className='container mx-auto py-8 px-4 w-3/4'>
        <div className='max-w-3xl mx-auto'>
          <Link
            href='/product'
            className='inline-flex items-center text-sm text-blue-600 hover:text-orange-700 hover:underline mb-6'>
            <ArrowLeft className='h-4 w-4 mr-1' />
            Back to Shopping
          </Link>

          <div className='bg-white p-6 rounded-lg shadow-sm mb-6'>
            <div className='flex items-start gap-4 border-b pb-6 mb-6'>
              <div className='w-12 h-12 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0'>
                <Check className='h-6 w-6 text-green-600' />
              </div>
              <div>
                <h1 className='text-2xl font-bold text-green-600 mb-1'>Refund Request Approved</h1>
                <p className='text-gray-600'>Your refund has been processed and the amount will be credited back to your account within 3-5 business days.</p>
              </div>
            </div>

            <div className='space-y-6'>
              <div>
                <h2 className='font-bold text-lg mb-3'>Refund Details</h2>
                <div className='space-y-3 text-sm'>
                  <div className='flex justify-between py-2 border-b'>
                    <span className='text-gray-600'>Order Number</span>
                    <span className='font-medium'>{refundInfo.token}</span>
                  </div>
                  <div className='flex justify-between py-2 border-b'>
                    <span className='text-gray-600'>Transaction ID</span>
                    <span className='font-medium'>{refundInfo.refundTxnID}</span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className='font-bold text-lg mb-3'>Returned Product</h2>
                <div className='flex items-center gap-4 p-4 bg-gray-50 rounded-lg'>
                  <div className='w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0'>
                    <Image src={Img3} alt='Product image' className='w-full h-full object-cover' />
                  </div>
                  <div>
                    <h3 className='font-medium mb-1'>Personalized Kitchen Cleaning Cloths, a set of 5 cute cloths measuring approximately 11.8 inches (about 30 cm)</h3>
                    <p className='text-sm text-gray-600'>Quantity: 1</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}