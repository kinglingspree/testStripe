"use client"

import { useState } from "react"
import Image from "next/image"
import Img1 from "@/app/product/img1.jpg";
import Img2 from "@/app/product/img2.jpg";
import Img3 from "@/app/product/img3.jpg";

export default function ProductGallery() {
  const [selectedImage, setSelectedImage] = useState(0)

  const images = [Img1, Img2, Img3, Img1, Img2, Img3]

  return (
    <div className="flex flex-col">
      <div className="relative group mb-2">
        <Image
          src={images[selectedImage]}
          alt="Product main image"
          width={600}
          height={600}
          className="object-cover"
        />
      </div>

      <div className="flex space-x-2 overflow-x-auto">
        {images.map((src, index) => (
          <button
            key={index}
            className={`border-2 p-1 ${selectedImage === index ? "border-orange-400" : "border-gray-200"}`}
            onClick={() => setSelectedImage(index)}
          >
            <Image
              src={src}
              alt={`Product thumbnail ${index + 1}`}
              width={60}
              height={60}
              className="object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  )
}

