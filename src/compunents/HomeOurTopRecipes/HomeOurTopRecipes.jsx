import axios from "axios";
import HomeCard from "../HomeCard/HomeCard";

export default async function HomeOurTopRecipes() {
    async function getAllData() {
    const Options = {
      url:`https://dummyjson.com/recipes?limit=4`,
      method:"GET"
    }
    let respons = await axios.request(Options);
    let productss = respons.data.recipes;
     return productss
    }
  let products = await  getAllData();
  

  return (
    <>
    <div className=" container mx-auto my-10 ">
        <h2 className="text-center text-black text-3xl font-bold">Our Top Recipes:</h2>
        <p className="text-gray-400 text-center my-10">Discover our top 4 recipes from our extensive menu. Please note that this is a dummy API response. Actual recipe data will be fetched from a real API.</p>
        <div className="AllCard grid grid-cols-12 gap-10">
          {products.map((p)=><HomeCard key={p.id} detalis={p} />)}
            
        </div>
    </div>
    </>
  )
}
