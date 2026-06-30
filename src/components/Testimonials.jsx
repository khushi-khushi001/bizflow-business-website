import { motion } from "framer-motion";
import { FaStar, FaQuoteRight } from "react-icons/fa";

function Testimonials() {

    const reviews = [
        {
            name: "Sarah",
            role: "Startup Founder",
            review: "The website quality excceded expectations and looked incredibly premium."
        },

        {
            name: "Daniel",
            role: "Business Owner",
            review: "Fast devlivery and excellent responsive design."
        },

        {
            name: "Emma",
            role: "Marketing Lead",
            review: "Our conversions improved after redesign."
        }
    ]
    return ( 
        <section className="relative px-6 lg:px-12  pb-36 overflow-hidden ">

            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px]
            h-[600px] bg-[#2563EB] blur-[250px] opacity-10 rounded-full "></div>

            <div className="max-w-7xl mx-auto relative">

                <motion.div
                initial={{opacity:0, y:40}}
                whileInView={{opacity:1, y:0}}
                className="text-center">

                    <p className="text-[#60A5FA] text-xl mt-10 uppercase tracking-[5px] font-semibold">
                        Testimonials
                    </p>

                    <h2 className="text-white text-5xl font-black mt-5">
                        What Clients Say
                    </h2>

                </motion.div>

                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20 items-stretch">

                    {reviews.map((item,index) => (

                        <motion.div
                        key={index}
                        initial={{opacity:0, y:40}}
                        whileInView={{opacity:1, y:0}}
                        transition={{delay:index*.15}}
                        whileHover={{scale:1.03}}
                        className="group relative  rounded-[36px] bg-white/5 border border-white/10
                        backdrop-blur-xl p-10 overflow-hidden cursor-pointer duration-500 
                        hover:border-[#60A5FA] hover:shadow-[0_0_80px_rgba(37,99,235..25)] ">

                            <div className="absolute right-8 top-8 text-[#60A5FA] text-5xl group-hover:rotate-12
                            duration-500">
                                <FaQuoteRight/>
                            </div>

                            <div className="flex gap-2 text-[#60A5FA] text-lg">
                                <FaStar size={28} />
                                <FaStar size={28}/>
                                <FaStar size={28}/>
                                <FaStar size={28}/>
                                <FaStar size={28}/>
                            </div>

                            <p className="text-white/75 mt-8 leading-8">
                            
                            {item.review}
                            </p>

                            <div className="mt-10">

                                <h3 className="text-white text-xl font-semibold ">

                                    {item.name}
                                </h3>

                                <p className="text-white/50">
                                    {item.role}
                                </p>
                            </div>

                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
     );
}

export default Testimonials;