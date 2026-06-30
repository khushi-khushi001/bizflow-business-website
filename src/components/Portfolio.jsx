import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

function Porfolio() {

    const projects = [
        {
            title: "SaaS Landing Page",
            tag: "React + Taiwind",
        },

        {
            title: "Business Website",
            tag: "Responsive Design",
        },

        {
            title: "AI Startup Website",
            tag: "Modern UI",
        },



    ]
    return ( 
        <section className="relative px-6 lg:px-12 pb-36">

            <div className="max-w-7xl mx-auto">

                <motion.div
                initial={{opacity:0, y:40}}
                whileInView={{opacity:1, y:0}}
                className="text-center">

                    <p className="text-[#60A5FA] uppercase text-xl tracking-[5px] font-semibold ">
                        Portfolio
                    </p>

                    <h2 className="text-white text-5xl font-black mt-5">
                        Selected Work
                    </h2>
                </motion.div>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">

                    {projects.map((project, index) => (

                        <motion.div key={index}
                        initial={{opacity:0, y:50}}
                        whileInView={{opacity:1,  y :0}}
                        transition={{delay:index*.12}}
                        whileHover={{scale:1.03}}
                        className="group relative overflow-hidden rounded-[36px] h-[450px]
                        cursor-pointer">

                            <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]
                            to-[#07101D]"></div>

                            <div className="absolute inset-0 opacity-20 group-hover:scale-125
                            duration-700 bg-[radial-gradient(circle,#60A5FA_1px,transparent_1px)] 
                            bg-[size:20px_20px]"></div>

                            <div className="absolute bottom-0 left-0 right-0 p-10 bg-gradient-to-t 
                            from-black to-transparent">

                                <p className="text-[#60A5FA] text-xl  ">
                                    {project.tag}
                                </p>

                                <h3 className="text-white text-3xl font-bold mt-4">
                                    {project.title}
                                </h3>

                                <button className="mt-8 w-[60px] h-[60px] rounded-full bg-white/10 text-white
                                flex items-center justify-center group-hover:translate-x-2 duration-300 ">

                                    <FaArrowRight/>
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
     );
}

export default Porfolio;