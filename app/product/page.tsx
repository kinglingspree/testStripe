'use client'

import ProductGallery from "@/components/product-gallery";
import ProductInfo from "@/components/product-info";
import ProductPurchase from "@/components/product-purchase";

const Product = () => {

  return (
    <div className="min-h-screen bg-white">
      <main className="container mx-auto py-4 mt-10 w-3/4">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-[35%]">
            <ProductGallery/>
          </div>
          <div className="lg:w-[65%] flex">
            <ProductInfo/>
            <ProductPurchase/>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Product;