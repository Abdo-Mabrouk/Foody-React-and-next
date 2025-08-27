import Image from "next/image";
import Link from "next/link";

export default  function RecipesCard({detalis}) {

  return (
    <>
    <div className=" py-10 border-b-4 border-amber-600 flex flex-col md:flex-row items-center gap-10">
        <div className="imgg w-[200px] h-[200px] overflow-hidden">
            <Image src={detalis.image} alt={detalis.name} className="rounded-full" width={200} height={200}/>
        </div>
        <div className="data space-y-3">
            <h3 className="text-xl text-amber-600 font-semibold">{detalis.name} </h3>
            <p className="text-gray-900 font-semibold text-lg">Ingredients: <span className="text-gray-400 text-sm"> {detalis.ingredients.join(", ")} </span></p>
            <button className="btn"> <Link href={`/productDetails/${detalis.id}`} >See details</Link> </button>
        </div>
    </div>
    </>
  )
}
