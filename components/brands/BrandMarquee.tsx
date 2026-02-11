'use client';

import { motion } from 'framer-motion';

const brands = [
    "GOODYEAR",
    "MERCEDES-BENZ",
    "BAYER",
    "WMF",
    "TOKENFLEX",
    "ASPİ NATURA",
    "PUB CULTURE",
    "ASPERA HOTELS",
    "FREZYA HOTEL",
    "CORNER IRISH PUB",
];

export default function BrandMarquee() {
    return (
        <section className="py-16 bg-deep-black border-t border-white/10 overflow-hidden">
            <div className="container mx-auto px-6 mb-8">
                <p className="text-xs font-bold tracking-[0.2em] text-deep-red uppercase">
                    Brands
                </p>
            </div>

            <div className="relative flex w-full overflow-hidden">
                <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-deep-black to-transparent z-10"></div>
                <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-deep-black to-transparent z-10"></div>

                <motion.div
                    className="flex whitespace-nowrap"
                    animate={{ x: [0, -1000] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 20
                    }}
                >
                    {[...brands, ...brands, ...brands].map((brand, index) => (
                        <div
                            key={index}
                            className="mx-8 md:mx-16 text-3xl md:text-5xl font-bold text-gray-800 hover:text-white transition-colors duration-500 cursor-default select-none grayscale opacity-70 hover:opacity-100"
                        >
                            {brand}
                        </div>
                    ))}
                </motion.div>
            </div>


        </section>
    );
}
