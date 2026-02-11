'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface Project {
    id: number;
    title: string;
    category: string;
    stats: string;
    image?: string; // Optional if we use placeholders
    color: string;
}



export default function FeaturedWorks() {
    const projects = [
        { id: 1, title: "Frezya Hotel", color: "bg-red-950", image: "/images/photos/1.jpg" },
        { id: 2, title: "Mec Creative", color: "bg-blue-950", image: "/images/photos/2.jpg" },
        { id: 8, title: "Accompany", color: "bg-yellow-950", image: "/images/photos/accompany-map.jpg" },
        { id: 3, title: "RealPeople", color: "bg-green-950", image: "/images/photos/accompany.jpg" },
        { id: 4, title: "Bayer", color: "bg-purple-950", image: "/images/photos/4.jpg" },
        { id: 5, title: "Yolcu360", color: "bg-orange-950", image: "/images/photos/5.png" },
        { id: 6, title: "Continis Vintage", color: "bg-cyan-950", image: "/images/photos/6.jpg" },
        { id: 7, title: "Bahçeşehir Üniversitesi", color: "bg-pink-950", image: "/images/photos/7.jpg" },
    ];

    return (
        <section id="works" className="py-20 bg-deep-black text-white min-h-[50vh] flex flex-col justify-center">
            <div className="container mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-bold mb-16 tracking-tighter text-center"
                >
                    BRAND EXPERIENCE
                </motion.h2>

                <div className="flex items-center justify-center min-h-[400px] w-full overflow-x-hidden pt-32 pb-20" style={{ perspective: '1000px' }}>
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, x: -50, rotateY: -30, z: -100 }}
                            whileInView={{ opacity: 1, x: 0, rotateY: -30, z: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`group relative w-60 h-60 ${project.color} cursor-pointer rounded-xl shadow-2xl border border-white/5 flex-shrink-0 transition-transform duration-300 hover:-translate-y-8 hover:z-10`}
                            style={{
                                marginLeft: index === 0 ? 0 : '-100px',
                                zIndex: projects.length - index
                            }}
                        >
                            {/* Project Image Wrapper (overflow hidden to crop image) */}
                            <div className="relative w-full h-full overflow-hidden rounded-xl">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover brightness-[0.5] group-hover:brightness-100 transition-all duration-500"
                                />
                                {/* Optional overlay inside image if needed */}
                                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300"></div>
                            </div>

                            {/* Floating Title Button (Above Card) - Visible on Group Hover, Red on Button Hover */}
                            <div className="absolute -top-14 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 pointer-events-none group-hover:pointer-events-auto">
                                <div className="bg-white/90 backdrop-blur-sm text-black px-4 py-2 rounded-full flex items-center gap-2 shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-deep-red hover:text-white cursor-pointer">
                                    <span className="text-xs font-bold whitespace-nowrap">{project.title}</span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                                        <path d="M5 12h14" />
                                        <path d="m12 5 7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
