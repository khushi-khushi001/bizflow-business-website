import { motion } from "framer-motion";
import { FaArrowRight, FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";

function Contact() {
    return (

        <section className="relative px-6 lg:px-12 pb-16 overflow-hidden">

            <div className="left-1/2 top-20 -translate-x-1/2 w-[650px] h-[250px]
            bg-[#2563EB] blur-[260px] opacity-10 rounded-full "></div>

            <div className="max-w-7xl mx-auto relative">

                <motion.div
                initial={{opacity:0, y:40}}
                whileInView={{opacity:1, y:0}}
                className="rounded-[42px] bg-gradient-to-br from-[#0D1526] to-[#0A1020]
                border border-white/10 overflow-hidden p-10 lg:p-16 ">

                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                        <div>

                            <p className="text-[#60A5FA] uppercase tracking-[5px]">
                                Contact
                            </p>

                            <h2 className="text-white text-5xl font-black mt-6">
                                Ready To Build Your Next Website?
                            </h2>

                            <p className="text-white/65 mt-8 leading-8 text-xl">

                                Let's create a premium business website with modern 
                                design and smooth experience.
                            </p>

                            <div className="flex gap-5 mt-10">

                                <a href="#" className="w-[56px] h-[56px] rounded-full
                                bg-white/5 flex items-center justify-center text-white
                                hover:bg-[#2563EB] duration-300 ">
                                    <FaInstagram size={28}/>
                                </a>

                                <a href="#" className="w-[56px] h-[56px] rounded-full
                                bg-white/5 flex items-center justify-center text-white
                                hover:bg-[#2563EB] duration-300 ">
                                    <FaLinkedin size={28}/>
                                </a>

                                <a href="#" className="w-[56px] h-[56px] rounded-full
                                bg-white/5 flex items-center justify-center text-white
                                hover:bg-[#2563EB] duration-300 ">
                                    <FaGithub size={28}/>
                                </a>
                            </div>
                        </div>

                        <form className="space-y-5 ">

                            <input placeholder="Your Name"
                            className="w-full rounded-[20px] bg-white/5 border border-white/10
                            p-5 text-white outline-none " />


                            <input placeholder="Email"
                            className="w-full rounded-[20px] bg-white/5 border border-white/10
                            p-5 text-white outline-none " />

                            <textarea rows="5" placeholder="Project Details"
                            className="w-full rounded-[20px] bg-white/5 border border-white/10 
                            p-5 text-white outline-none "></textarea>

                            <button className="w-full text-lg rounded-full bg-[#2563EB] py-5 text-white 
                            font-semibold flex items-center justify-center gap-3 hover:scale-[1.03]
                            duration-300 ">
                                Send Message
                                <FaArrowRight/>
                            </button>
                        </form>
                    </div>
                </motion.div>

                <div className="text-center mt-16 text-white/40">

                    &copy; 2026 BizFlow — Designed with React + Tailwind 
                </div>
            </div>
        </section>
      );
}

export default Contact;