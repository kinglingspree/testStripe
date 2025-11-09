import { Search, ShoppingCart, Menu, ChevronDown } from "lucide-react"
import Image from "next/image"
import PaypalImg from '../app/paypal.svg'

export default function Header() {
  return (
    <div className="flex flex-col w-full">
      <div className="bg-[#131921] text-white p-2">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Image
              src={PaypalImg}
              alt="Paypal"
              width={30}
              height={20}
              className="object-contain"
            />
            <div className="flex items-center text-sm">
              <span className="mr-1">Deliver to</span>
              <span>China</span>
            </div>
          </div>

          <div className="flex-1 max-w-4xl mx-4">
            <div className="flex">
              <button className="bg-gray-100 text-black px-4 py-2 rounded-l-md flex items-center">
                All
                <ChevronDown className="h-4 w-4 ml-1" />
              </button>
              <input type="text" placeholder="kitchen and dining" className="flex-1 p-2 outline-none" />
              <button className="bg-[#febd69] px-4 py-2 rounded-r-md">
                <Search className="h-5 w-5 text-neutral-700" />
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="text-sm">
              <div>Hello, Sign In</div>
            </div>
            <div className="text-sm">
              <div>Returns & Orders</div>
            </div>
            <div className="flex items-center">
              <ShoppingCart className="h-8 w-8" />
              <span className="font-bold">Cart</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#232f3e] text-white p-2">
        <div className="container mx-auto flex items-center space-x-4">
          <button className="flex items-center">
            <Menu className="h-6 w-6 mr-1" />
            All
          </button>
          <button>Today's Deals</button>
          <button>Customer Service</button>
          <button>Gift Cards</button>
          <button>Sell</button>
        </div>
      </div>
    </div>
  )
}