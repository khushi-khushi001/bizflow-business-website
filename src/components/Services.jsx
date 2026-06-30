import { motion } from "framer-motion";
import { FaCode, FaLaptopCode, FaRocket, FaMobileAlt } from "react-icons/fa";

function Services() {

    const services = [
        {
            icon: <FaLaptopCode/>,
            title: "Business Website",
            desc: "Modern responsive websites with premium UI."
        },

        {
            icon: <FaCode/>,
            title: "Custom Development",
            desc: "Fast scalable web applications."
        },

        {
            icon: <FaMobileAlt/>,
            title: "Responsive Design",
            desc: "Perfect experience on every device."
        },

        {
            icon: <FaRocket/>,
            title: "Performance",
            desc: "Optimized speed and better conversions."
        },
    ]

    return (  
        <section className="relative px-6 lg:px-12 pb-40 overflow-hidden">

            <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[650px]
            h-[650px] bg-[#2563EB/15] blur-[260px] opacity-10 rounded-full">

            </div>

            <div className="max-w-7xl mx-auto relative">

                <motion.div
                 initial={{opacity:0, y: 40}}
                 whileInView={{opacity:1, y: 0}}
                 transition={{duration:.8}}
                 className="text-center">

                    <p className="text-[#60A5FA] uppercase tracking-[5px] text-xl font-semibold">
                        Services
                    </p>

                    <h2 className="text-white text-5xl font-black mt-5">
                        What We Offer
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 mt-20 items-stretch">

                    {services.map((item,index) => (

                        <motion.div
                        key={index}
                        initial={{opacity:0, y: 60}}
                        whileInView={{opacity:1, y: 0}}
                        transition={{delay:index*.12}}
                        whileHover={{ scale:1.05}}
                        className="group relative h-full min-h-[220px] rounded-[36px] bg-white/5 backdrop-blur-xl
                        border border-white/10 p-10 overflow-hidden hover:border-[#2563EB] cursor-pointer duration-500 flex flex-col">

                            <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB]/0 
                            to-[#60A5FA]/20 opacity-0 group-hover:opacity-100 duration-700 "></div>

                            <div className="relative w-[80px] h-[80px] rounded-[28px] bg-[#2563EB]
                            flex items-center justify-center text-[#60A5FA] text-4xl 
                            group-hover:rotate-[8deg] duration-500 ">

                                {item.icon}
                            </div>

                            <h3 className="relative text-white text-2xl font-bold mt-8">

                                {item.title}
                            </h3>

                            <p className="relative text-white/65 mt-5 leading-8">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;