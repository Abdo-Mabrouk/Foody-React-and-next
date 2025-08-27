import Image from "next/image"
import Link from "next/link";

function HomeCard({detalis}) {
    console.log(detalis);
    
  return (
    <div className="col-span-12 md:col-span-6 lg:col-span-3 mx-5 md:mx-0 border-2 border-amber-600 rounded-md overflow-hidden">
        <Image src={detalis.image} alt="Random Image" className="mx-auto"  width={300}  height={0}/>
        <div className="text p-5 space-y-5">
            <h3 className="text-center text-black font-bold">{detalis.name}</h3>
            <p className=" text-gray-400">Lorem ipsum dolor sit amet, consectetur adipisicing elit. Repudiandae sed quae sit nulla! Itaque, recusandae.</p>
            <Link href={`/productDetails/${detalis.id}`}><button className="btn w-full">See Our Recipes</button></Link>
        </div>
    </div>
  )
}

export default HomeCard