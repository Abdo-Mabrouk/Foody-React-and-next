import Link from "next/link";

export default function HomeHeroSection() {
  return (
    <div className="min-h-screen bg-cover bg-center flex justify-center items-center " style={{backgroundImage:"linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('/bg.jpg')",}}>
        <div className="container text-center space-y-5 ">
            <h2 className=' text-4xl font-bold text-white'>Welcome to our restaurant!</h2>
            <p className="text-gray-500 text-lg">We serve delicious and fresh food, with a focus on our signature dishes Lorem ipsum dolor, sit amet consectetur adipisicing elit. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quisquam, quam. Magnam, consequuntur..</p>
            <Link href="/recipes"><button className="btn border-2 border-amber-700 hover:bg-black">See Our Recipes</button></Link>
        </div>
    </div>
  )
}
