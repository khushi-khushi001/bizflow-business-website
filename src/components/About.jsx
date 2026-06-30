import { motion } from "framer-motion";
import { div } from "framer-motion/client";
import { FaCheckCircle, FaAward, FaChartLine } from "react-icons/fa";

function About() {

    const points = [
        "Premium UI Design",
        "Responsive Layout",
        "Fast Performance"
    ]

    const stats = [
        {
            icon: <FaAward/>,
            number: "3+",
            title: "Years Experience"
        },

        {
            icon: <FaChartLine/>,
            number: "250+",
            title: "Projects"
        },
    ]

    return ( 
        <section className="relative px-6 lg:px-12 pb-36 overflow-hidden">

            <div className="absolute right-0 top-0 w-[500px] h-[500px] bg-[#2563EB] blur-[250px]
            opacity-10 rounded-full"></div>

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative">

                <motion.div
                initial={{opacity:0, x:-40}}
                whileInView={{opacity:1, x:0}}
                transition={{duration:.8}}>

                    <p className="text-[#60A5FA] uppercase mt-10 tracking-[5px] text-3xl font-semibold">
                        About
                    </p>

                    <h2 className="text-white text-5xl font-black mt-5">
                        Designing Websites That Convert
                    </h2>

                    <p className="text-white/65 leading-8  mt-8 text-xl">
                        We build premium business websites focused on speed,
                        responsive design, modern UI and conversion.
                    </p>

                    <div className="mt-10 space-y-5">
                        {points.map((item,index) => (

                            <div key={index}
                            className="flex items-center gap-4">

                                <div className="text-[#60A5FA] text-xl ">
                                    <FaCheckCircle/>
                                </div>

                                <p className="text-white text-xl">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <div className="grid gap-8 mt-20">

                    {stats.map((item,index) => (

                        <motion.div
                        key={index}
                        initial={{opacity:0, y:40}}
                        whileInView={{opacity:1, y:0}}
                        transition={{delay:index*.2}}
                        whileHover={{scale:1.03}}
                        className="group rounded-[36px] lg:w-[500px] lg:h-[260px] bg-white/5 border border-white/10 
                        backdrop-blur-xl p-10 cursor-pointer duration-500 hover:border-[#60A5FA]">

                            <div className="w-[80px] h-[80px] rounded-[28px] bg-[#2563EB]/5 text-[#60A5FA]
                            text-4xl flex items-center justify-center">

                                {item.icon}
                            </div>

                            <h3 className="text-[60A5FA] text-5xl font-black mt-6">

                                {item.number}
                            </h3>

                            <p className="text-white mt-4 text-xl">

                                {item.title}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
     );
}

export default About;