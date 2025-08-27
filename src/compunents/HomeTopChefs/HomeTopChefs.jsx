import Image from "next/image";
import chef1 from "@/imge/chef1.webp"
import chef2 from "@/imge/chef2.webp"
import chef3 from "@/imge/chef3.webp"

export default function HomeTopChefs() {
  return (
    <>
        <div className=" container mx-auto my-10 ">
        <h2 className="text-center text-black text-3xl font-bold">Meet Our Top Chefs:</h2>
        <p className="text-gray-400 text-center my-10">Our talented chefs bring passion, creativity, and expertise to every dish. Get to know the masterminds behind our menu.</p>
        <div className="AllCard grid grid-cols-12 gap-10">
            <div className="card col-span-12 md:col-span-6 lg:col-span-4 mx-5 md:mx-0 rounded-md overflow-hidden">
              <div className="img h-[285px] overflow-hidden">
                <Image src={chef1} width={600} height={400}/>
              </div>
              <div className="p-5 space-y-3">
                <h3 className="text-black font-bold text-2xl">Chef John Doe</h3>
                <p className="text-amber-600">Head Chef</p>
                <p className="text-gray-400">With over 15 years of experience, Chef John specializes in modern European cuisine.</p>
              </div>

            </div>            
            <div className="card col-span-12 md:col-span-6 lg:col-span-4 mx-5 md:mx-0 rounded-md overflow-hidden">
              <div className="img h-[285px] overflow-hidden">
                <Image src={chef2} width={600} height={400}/>
              </div>
              <div className="p-5 space-y-3">
                <h3 className="text-black font-bold text-2xl">Chef Jane Smith</h3>
                <p className="text-amber-600">Pastry Chef</p>
                <p className="text-gray-400">Chef Jane is renowned for her exquisite desserts and creative pastry designs.</p>
              </div>

            </div>            
            <div className="card col-span-12 md:col-span-6 lg:col-span-4 mx-5 md:mx-0 rounded-md overflow-hidden">
              <div className="img h-[285px] overflow-hidden">
                <Image src={chef3} className="h-full" width={600} height={600}/>
              </div>
              <div className="p-5 space-y-3">
                <h3 className="text-black font-bold text-2xl">Chef Mike Johnson</h3>
                <p className="text-amber-600">Sous Chef</p>
                <p className="text-gray-400">A master of Asian fusion, Chef Mike brings bold flavors to every dish.</p>
              </div>

            </div>            
        </div>
    </div>
    </>
  )
}
