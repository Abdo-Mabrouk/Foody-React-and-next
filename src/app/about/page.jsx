import img1 from "@/imge/about1.webp"
import img2 from "@/imge/about2.webp"
import img3 from "@/imge/about3.webp"
import Image from "next/image"
export default function about() {
  return (
    <>
    <div className="max-w-4xl mx-auto p-6 space-y-10 my-20 text-center  ">
      <div className="space-y-5">
        <h2 className="text-black text-3xl font-bold ">Our Mission</h2>
        <p className="text-gray-500 text-lg">At <span className="font-bold text-gray-800 text-2xl">Foody</span>, we are passionate about delivering delicious, high-quality meals that bring people together. Our mission is to create unforgettable dining experiences by combining fresh ingredients, innovative recipes, and a commitment to excellence.</p>
      </div>
      <div className=" flex flex-col items-center md:flex-row gap-5 justify-center ">
        <Image src={img1} width={300} height={500}/>
        <Image src={img2} width={300} height={500}/>
        <Image src={img3} width={350} height={500}/>
      </div>
      <div className="space-y-5">
        <h2 className="text-black text-3xl font-bold ">Our Story</h2>
        <p className="text-gray-500 text-lg">Founded in 2025, <span className="font-bold text-gray-800 text-2xl">Foody</span> started as a small family-owned restaurant with a big dream. Over the years, we’ve grown into a beloved destination for food lovers, known for our warm hospitality and mouthwatering dishes. Every meal we serve is a reflection of our dedication to quality and our love for bringing people together.</p>
      </div>
      <div className="space-y-5">
        <h2 className="text-black text-3xl font-bold ">Meet Our Team</h2>
        <p className="text-gray-500 text-lg">Our team is made up of passionate chefs, friendly staff, and dedicated professionals who work tirelessly to ensure every visit is exceptional. We believe that great food starts with great people, and we’re proud of the talented individuals who make <span className="font-bold text-gray-800 text-2xl">Foody</span> what it is today.</p>
      </div>
    </div>
    </>
  )
}
