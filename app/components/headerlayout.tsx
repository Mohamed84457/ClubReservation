"use client";

// components
import Navigation from "./nav";

// icons
import AccountCircleIcon from "@mui/icons-material/AccountCircle";

// next
import Image from "next/image";
import Link from "next/link";

export default function HeaderLayout() {
  return (
    <header className="bg-white h-16 px-6 flex items-center justify-between shadow-md">
      
      {/* Logo */}
      <Link href={"/Home"} className="flex items-center gap-2 cursor-pointer group">
      <div className=" flex items-center gap-2 cursor-pointer ">  
        {/* group-hover:animate-pulse */}
        <Image
        className=" group-hover:animate-pulse  transition-all duration-200"
          src="/test.png"
          alt="logo"
          width={40}
          height={40}
        />
        <span className="text-xl font-bold text-gray-800">
          Sportify
        </span>
      </div>
      </Link>

      {/* Navigation */}
      <div className="w-4/5 md:1/4 flex justify-center">
        <Navigation />
      </div>

      {/* Profile */}
      <div className="flex items-center">
        <AccountCircleIcon
          fontSize="large"
          className="text-gray-700 cursor-pointer hover:text-green-500 transition"
        />
      </div>
    </header>
  );
}