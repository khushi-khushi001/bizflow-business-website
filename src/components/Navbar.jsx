import { useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

    const [open, setOpen] = useState(false);

    const links = [
        "Home",
        "Services", "About", "Portfolio", "Contact"
    ];

    return ( 
       <motion.nav
       initial={{y: -60, opacity: 0}}
       animate={{y:0, opacity:1}}
       transition={{duration:0.6}}
       className="fixed top-0 right-0 w-full z-50 bg-[#0B1220]/80
       border-b border-white/10 ">

        <div className="w-full px-8 lg:px-12">

            <div className="h-[74px] flex justify-between items-center">

                <h1 className=" text-white text-4xl font-black tracking-tight">
                    Biz<span className="text-[#3B82F6]">Flow</span>
                </h1>

                <div className="hidden md:flex gap-10 items-center">

                    {links.map((item) => (
                        <a key={item}
                         href={`#${item.toLowerCase()}`}
                         className="text-white/80 text-[i6px] no-underline text-xl hover:text-[#60A5FA] 
                         transition duration-300 relative after:absolute after:left-0 after:-bottom-2
                         after:w-0 after:h-[2px] after:bg-[#60A5FA] hover:after:w-full after:duration-300">

                            {item}
                         </a>
                    ))}

                    <button className="ml-2 rounded-full px-7 py-3 bg-gradient-to-r from-[#2563EB]
                    to-[#60A5FA] text-white font-semibold shadow-xl 
                    hover:scale-105 duration-300 ">
                        Get Started
                    </button>
                </div>

                <button className="md:hidden text-white text-3xl"
                onClick={() => setOpen(!open)}>
                    {open ? <FaTimes/> : <FaBars/>}
                </button>
            </div>

            {open && (
                <motion.div
                initial={{opacity:0, y:-20}}
                animate={{opacity:1, y:0}}
                className="md:hidden pb-8 flex flex-col text-xl gap-5">
                    {links.map((item) => (
                        <a key={item}
                         href={`#${item.toLowerCase()}`}
                         className="no-underline text-white">
                            {item}
                         </a>
                    ))}

                    <button className="rounded-full py-3 bg-[#2563EB]">
                        Get Started
                    </button>
                </motion.div>
            )}
        </div>
       </motion.nav>
     );
}

export default Navbar;