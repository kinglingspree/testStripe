import { Star } from "lucide-react"

export default function ProductInfo() {

  return (
    <div className="flex-1">
      <h1 className="text-xl font-medium mb-1">
        Personalized Kitchen Cleaning Cloths, a set of 5 cute cloths measuring approximately 11.8 inches (about 30 cm) each.
      </h1>

      <div className="flex items-center mb-2">
        <div className="text-sm text-blue-600 hover:text-orange-700 hover:underline cursor-pointer">Brand: RUN LONG</div>
        <div className="flex items-center ml-4">
          <div className="text-sm font-medium">5.0</div>
          <div className="flex items-center mx-1">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-orange-400 text-orange-400" />
            ))}
          </div>
          <div className="text-sm text-blue-600 hover:text-orange-700 hover:underline cursor-pointer">7 ratings</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm mb-6">
        <div className="flex justify-between border-b py-2">
          <span className="font-bold">Color</span>
          <span>Pattern</span>
        </div>
        <div className="flex justify-between border-b py-2">
          <span className="font-bold">Brand</span>
          <span>RUN LONG</span>
        </div>
        <div className="flex justify-between border-b py-2">
          <span className="font-bold">Towel Style</span>
          <span>Cleaning Cloth</span>
        </div>
        <div className="flex justify-between border-b py-2">
          <span className="font-bold">Age Range Description</span>
          <span>All ages</span>
        </div>
        <div className="flex justify-between border-b py-2">
          <span className="font-bold">Material</span>
          <span>Cotton Blend</span>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold mb-4">About this item</h2>
        <ul className="list-disc pl-5 space-y-2 text-sm">
          <li>
            Expertly crafted cloths made from high-quality blended yarn, soft, comfortable, and highly absorbent, making your cleaning tasks simple and convenient. Additionally, the cloths have undergone a printing process that makes their colors vibrant and fade-resistant, extending their lifespan.
          </li>
          <li>
            Measuring 12 inches x 12 inches (approximately 30.0 x 30.0 cm), they are perfectly sized for handling while also accommodating size, folding, and other areas. They are handy during the cleaning process. Our kitchen cloths are not only practical but also affordable. Make the most of every cleaning opportunity to refresh your kitchen.
          </li>
          <li>
            We take pride in our quality and use advanced sewing techniques to ensure these cloths are durable. The sewing process has been tested multiple times to ensure the strength and durability of the sewn areas, so you can use them with confidence. The unique stitching structure provides excellent water and grease absorption, easily wiping away grease and keeping your kitchen clean. These cloths can also be disinfected at high temperatures to ensure they remain hygienic. We offer excellent after-sales service.
          </li>
        </ul>
      </div>
    </div>
  )
}