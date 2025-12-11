import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { Menu, X } from "lucide-react";


const navItems = [
    { name: "Home", href: "#" },
    { name: "About Us", href: "#" },
    { name: "Services", href: "#" },
    { name: "Blogs", href: "#" },
    { name: "Jobs", href: "#" },
    { name: "Gallery", href: "#" },
];

const NavBar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="w-full h-18 bg-transparent flex justify-center px-38 border-b border-[#2A2A28]">
            <nav className="bg-[#222221] w-full h-full flex justify-between items-center px-4">
                <Link
                    href="#hero"
                    className="text-2xl font-extrabold tracking-tight text-white hover:text-purple-400 transition"
                >
                    <Image src="https://www.avmgmt.com.np/logo-blue.png" alt="AppOS Logo" width={150} height={100} />
                </Link>

                <div className="flex items-center space-x-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="text-lg text-zinc-300 hover:text-white hover:scale-105 transition-all duration-300 relative group"
                        >
                            {item.name}
                            <span className="absolute left-0 bottom-[-5px] w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full"></span>
                        </Link>
                    ))}
                </div>

                <button className="px-6 py-2 text-white bg-amber-500 hover:bg-amber-600
                 font-semibold rounded-lg shadow-md  transition-all text-base"
                >
                    Get Started
                </button>
            </nav>
        </header>
    );
};

export default NavBar;