'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { Instagram, Linkedin, Mail } from 'lucide-react';

export default function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end start'],
    });

    // Parallax effects for the image stack
    const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const y2 = useTransform(scrollYProgress, [0, 1], [0, 300]);
    const y3 = useTransform(scrollYProgress, [0, 1], [0, 400]);

    // Opacity fade out
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section
            ref={containerRef}
            className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-deep-black"
        >
            {/* Simple Hero Text */}
            <div className="flex flex-col items-center justify-center w-full px-[2px] transition-all duration-300">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative z-10 text-[18vw] font-black text-deep-red tracking-tighter leading-none select-none text-center w-full mix-blend-difference pointer-events-auto hover:z-[60] transition-all duration-300"
                >
                    PORTFOLIO
                </motion.h1>

                {/* Brands Marquee in Hero */}
                <div className="w-full overflow-hidden mt-0 pointer-events-auto mix-blend-normal">
                    <motion.div
                        className="flex whitespace-nowrap"
                        animate={{ x: ["0%", "-25%"] }}
                        transition={{
                            repeat: Infinity,
                            ease: "linear",
                            duration: 12
                        }}
                    >
                        {[
                            "GOODYEAR", "MERCEDES-BENZ", "BAYER", "WMF", "TOKENFLEX",
                            "ASPERA HOTELS", "FREZYA HOTEL", "CORNER IRISH PUB",
                            "GOODYEAR", "MERCEDES-BENZ", "BAYER", "WMF", "TOKENFLEX",
                            "ASPERA HOTELS", "FREZYA HOTEL", "CORNER IRISH PUB",
                            "GOODYEAR", "MERCEDES-BENZ", "BAYER", "WMF", "TOKENFLEX",
                            "ASPERA HOTELS", "FREZYA HOTEL", "CORNER IRISH PUB",
                            "GOODYEAR", "MERCEDES-BENZ", "BAYER", "WMF", "TOKENFLEX",
                            "ASPERA HOTELS", "FREZYA HOTEL", "CORNER IRISH PUB"
                        ].map((brand, index) => (
                            <div
                                key={index}
                                className="mx-8 md:mx-16 text-3xl md:text-5xl font-bold text-gray-800 hover:text-white transition-colors duration-500 cursor-default select-none grayscale opacity-70 hover:opacity-100"
                            >
                                {brand}
                            </div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Social Icons */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute bottom-8 right-8 z-20 flex gap-6"
            >
                <a href="https://www.instagram.com/setenayysun/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-deep-red transition-colors duration-300">
                    <Instagram size={24} />
                </a>
                <a href="https://www.linkedin.com/in/setenay-sun-531717236?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" target="_blank" rel="noopener noreferrer" className="text-white hover:text-deep-red transition-colors duration-300">
                    <Linkedin size={24} />
                </a>
                <a href="mailto:setenaysunn@outlook.com" className="text-white hover:text-deep-red transition-colors duration-300">
                    <Mail size={24} />
                </a>
            </motion.div>

            {/* Center Bottom Image Overlay */}
            <motion.div
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
            >
                <div className="relative w-[108vw] h-[84vh] md:w-[84vw] md:h-[102vh]">
                    <Image
                        src="/images/Adsız tasarım.png"
                        alt="Setenay Sun"
                        fill
                        className="object-contain object-bottom brightness-[0.8] grayscale-[0.15]"
                        priority
                    />
                </div>
            </motion.div>

        </section>
    );
}
