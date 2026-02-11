'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function PersonalProjects() {
    const projects = [
        { id: 2, src: "/personal_project/27.jpg", alt: "Personal Project 2" },
        { id: 3, src: "/personal_project/28.jpg", alt: "Personal Project 3" },
        { id: 4, src: "/personal_project/29.jpg", alt: "Personal Project 4" },
        { id: 5, src: "/personal_project/30.jpg", alt: "Personal Project 5" },
        { id: 6, src: "/personal_project/31.jpg", alt: "Personal Project 6" },
        { id: 7, src: "/personal_project/32.jpg", alt: "Personal Project 7" },
    ];

    return (
        <section id="personal-projects" className="py-20 bg-deep-black text-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-sm font-bold tracking-[0.3em] text-deep-red mb-2 uppercase">PERSONAL PROJECTS</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative group aspect-[4/5] overflow-hidden rounded-xl bg-white/5"
                        >
                            <Image
                                src={project.src}
                                alt={project.alt}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
