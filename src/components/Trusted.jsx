import { motion } from "framer-motion";
import { FaGoogle, FaSlack, FaStripe, FaSpotify } from "react-icons/fa";

function Trusted() {

    const brands = [
        {
            icon: <FaGoogle/>,
            name: "Google"
        },

        {
            icon: <FaSlack/>,
            name: "Google"
        },

        {
            icon: <FaSpotify/>,
            name: "Google"
        },

        {
            icon: <FaStripe/>,
            name: "Google"
        },

        {
            icon: "N",
            name: "Notion"
        },
    ]

    const stats = [
        {
            number: "250+",
            title : "Projects Delivered"
        },

        {
            number: "98%",
            title : "Client Satisfaction"
        },

        {
            number: "24/7",
            title : "Support"
        },
    ]

    return (  
        <section className=" relative px-6 py-40 lg:px-12 pb-28 overflow-hidden ">

            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[600px]
            bg-[#2563EB] opacity-10 blur-[220px] rounded-full "></div>

            <div className="max-w-7xl mx-auto relative">

                <motion.div
                 initial={{opacity:0, y:40}}
                 whileInView={{opacity:1, y:0}}
                 transition={{duration:.7}}
                 className="text-center">

                    <p className="text-[#60a5FA] uppercase tracking-[5px] font-semibold text-xl ">

                        Trusted Worldwide
                    </p>

                    <h2 className="text-white font-black text-4xl mt-5">
                        Companies Love Our Work
                    </h2>

                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-10 mt-16">

                    {brands.map((brand, index) => (
                        <motion.div
                        key={index}
                        initial={{opacity:0, y:40}}
                        whileInView={{opacity:1, y:0}}
                        transition={{delay:index*.1}}
                        whileHover={{y:-10, scale:1.06}}
                        className="group rounded-[30px] bg-white/5 backdrop-blur-xl border border-white/10
                        p-8 cursor-pointer duration-500 hover:border-[#60A5FA] 
                        hover-shadow-[0_0_60px_rgba(37,99,235,.35)] ">

                            <div className="text-5xl flex justify-center text-white group-hover:text-[#60A5FA] duration-500">

                                {brand.icon}
                            </div>

                            <p className="text-center text-white/70 mt-5 group-hover:text-white duration-500">
                                {brand.name}
                            </p>

                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 ">

                    {stats.map((item,index) => (
                        <motion.div
                        key={index}
                        initial={{opacity:0, scale: .8}}
                        whileInView={{opacity:1, scale: 1}}
                        transition={{delay:index*.15}}
                        whileHover={{y:-12}}
                        className=" group rounded-[36px] bg-gradient-to-br from-white/5 to-white/10 border border-white/10
                        p-10 backdrop-blur-xl overflow-hidden relative cursor-pointer">

                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r
                            from-[#2563EB]/10 to-[#60A5FA] opacity-0 group-hover:opacity-100  duration-700"></div>

                            <h2 className="relative text-5xl font-black text-[#60A5FA]">

                                {item.number}
                            </h2>

                            <p className="relative text-white/70 text-lg mt-3">
                                {item.title}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Trusted;