import { motion } from "framer-motion";

function Hero() {
    return ( 
        <section className="min-h-[calc(100vh-74px)]  px-6 lg:px-12 relative 
        overflow-hidden ">

            <div className="absloute top-20 right-0 w-[250px] h-[250px]
            bg-[#2563EB] blur-[220px] opacity-20 rounded-full "></div>

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 ">

                <motion.div
                initial={{opacity:0, y:-40}}
                animate={{opacity:1, y:0}}
                transition={{duration:0.8}}>

                    <p className="text-[#60A5FA] font-semibold mb-2 text-xl">
                        Premium Digital Experience
                    </p>

                    <h1 className="text-white font-black text-5xl lg:text-7xl leading-tight">
                        Grow Your

                        <span className="block bg-gradient-to-r from-[#60A5FA] to-[#2563EB]
                        bg-clip-text text-transparent">
                            Business
                        </span>

                        Online
                    </h1>

                    <p className="text-white/70 mt-8 text-lg leading-8">
                    Build modern responsive websites that attract clents and increase trust.</p>

                    <div className="flex gap-5 mt-10 flex-wrap">

                        <button className="rounded-3xl px-8 py-4 bg-[#2563EB] text-white 
                        hover:scale-105 duration-300">
                            Get Started 
                        </button>

                        <button className="rounded-3xl px-8 py-4 border border-white/20 text-white">
                            Portfolio
                        </button>
                    </div>
                </motion.div>

                <motion.div
                initial={{opacity:0, x:40}}
                animate={{opacity:1, x:0}}
                transition={{duration:0.8}}
                className="relative">

                    <div className="rounded-[36px] bg-white/5 backdrop-blur-xl border
                    border-white/10 p-8 shadow-2xl ">

                        <div className="rounded-[28px] bg-gradient-to-br from-[#2563EB]
                        to-[#60A5FA] h-[420px] p-8">

                            <div className="flex justify-between">

                                <div>
                                    <p className="text-white/80">
                                        Revenue
                                    </p>

                                    <h2 className="text-white text-4xl font-bold">
                                        +320%
                                    </h2>
                                </div>

                                <div className="bg-white/20 rounded-3xl px-5 py-5 text-white">

                                    Live
                                </div>
                            </div>

                            <div className="mt-20 grid grid-cols-2 gap-4">

                                <div className="bg-white/20 rounded-3xl p-5">

                                    <h3 className="text-3xl tex-white font-bold">
                                        100+
                                    </h3>

                                    <p className="text-white/70">
                                        Clients
                                    </p>
                                </div>

                                <div className="bg-white/20 rounded-3xl p-5">

                                    <h3 className="text-3xl tex-white font-bold">
                                        98%
                                    </h3>

                                    <p className="text-white/70">
                                        Success
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
     );
}

export default Hero;