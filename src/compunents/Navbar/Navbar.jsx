"use client";
import Link from "next/link"
import { usePathname } from "next/navigation";

function Navbar() {
    const pathname = usePathname();
  return (
    <>
    <div className="bg-black text-white px-3 py-4 fixed top-0 left-0 w-full z-50 ">
        <div className="container mx-auto flex justify-between items-center ">
            <h1 className="text-2xl text-amber-600">foody</h1>
            <ul className="flex gap-3 md:gap-5 items-center">
                <li><Link className={ pathname === "/" ? "text-amber-600" : "hover:text-amber-600 transition-colors duration-300 text-sm md:text-lg"}  href="/">home</Link></li>
                <li><Link className={ pathname === "/about" ? "text-amber-600" : "hover:text-amber-600 transition-colors duration-300 text-sm md:text-lg"}  href="/about">about</Link></li>
                <li><Link className={ pathname === "/recipes" ? "text-amber-600" : "hover:text-amber-600 transition-colors duration-300 text-sm md:text-lg"}  href="/recipes">recipes</Link></li>
                <li><Link className={ pathname === "/contact" ? "text-amber-600" : "hover:text-amber-600 transition-colors duration-300 text-sm md:text-lg"}  href="/contact">contact</Link></li>
            </ul>
        </div>
    </div>
    
    </>
  )
}

export default Navbar