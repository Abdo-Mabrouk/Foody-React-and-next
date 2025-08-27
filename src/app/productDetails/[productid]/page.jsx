import axios from 'axios';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'





async function page({params}) {
  let {productid} = await params;
  async function GetASingleRecipe() {
  const Options = {
    url:`https://dummyjson.com/recipes/${productid}`,
    method:"GET"
  }
  let respons = await axios.request(Options);
  let productss = respons.data;
    return productss
  }
  let products = await  GetASingleRecipe();
  
    
    
  return (
    <>
    <div className=" container mx-auto min-h-screen flex items-center gap-10">
      <div className="imgg  rounded-2xl overflow-hidden">
          <Image src={products.image} alt="" className="" width={600} height={600}/>
      </div>
      <div className="">
      <div className="data space-y-10">
  <h3 className='text-amber-600 font-bold text-3xl'>{products.name}</h3>

  <div className="h-fit relative space-y-5">
    <p className='text-green-800 font-bold text-xl'>Ingredients:</p>
 <p className='ps-5 before:absolute before:w-1 before:-start-0 before:h-8 before:bg-green-800 flex items-center'>{products.ingredients.join(", ")} </p>
  </div>

  <div className="">
    <p className='text-amber-700 font-bold text-3xl'>Instructions:</p>
    <ul className="list-disc ps-8 space-y-1">
      {products.instructions.map((step, index) => (
        <li key={index} className="text-gray-700">
          {step}
        </li>
      ))}
    </ul>
  </div>
  <Link href="/recipes"><button className="btn border-2 border-amber-700 hover:bg-black">See Our Recipes</button></Link>

</div>

      </div>

      
    </div>
    </>
  )
}

export default page