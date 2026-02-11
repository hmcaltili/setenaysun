'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function AboutSection() {
    const skills = [
        "Digital Strategy",
        "Content Planning",
        "Creative Direction",
        "Adobe Creative Suite",
        "Meta Business Suite",
        "Social Media Management",
        "Copywriting",
        "Trend Analysis"
    ];

    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <section id="about" className="py-24 bg-deep-black text-white relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
                <div className="absolute top-1/4 -right-20 w-96 h-96 bg-deep-red rounded-full blur-[100px]"></div>
                <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-blue-900 rounded-full blur-[100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col gap-20">

                    {/* About Me Section - Horizontal/Full Width */}
                    <motion.div
                        id="about-intro"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="max-w-5xl mx-auto"
                    >
                        <div className="text-center mb-12">
                            <h2 className="text-sm font-bold tracking-[0.3em] text-deep-red mb-6">ABOUT ME</h2>
                            <h3 className="text-3xl md:text-5xl font-bold leading-tight mb-2">
                                I’m a slow walker but
                            </h3>
                            <h3 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
                                I never walk back.
                            </h3>
                        </div>

                        <div className="space-y-6 text-gray-400 text-lg leading-relaxed text-center">
                            <p>
                                I studied Advertising at <span className="text-white font-semibold">Bahçeşehir University</span>, where I developed a strong foundation in creative communication, brand strategy, and storytelling. Since then, I have been working at the intersection of creativity, digital culture, and audience behavior, focusing on building communication that feels both strategic and human.
                            </p>
                            <p>
                                I have collaborated with brands such as <span className="text-white font-semibold">Yolcu360</span>, <span className="text-white font-semibold">Mercedes-Benz Kariyer</span>, <span className="text-white font-semibold">Akenerji</span>, <span className="text-white font-semibold">Kolaygelsin</span>, <span className="text-white font-semibold">Goodyear</span>, <span className="text-white font-semibold">Tokenflex</span>, and <span className="text-white font-semibold">WMF</span>, creating social media content, shaping brand voices, and developing communication strategies tailored to each brand’s identity. Working across different industries taught me how to translate brand values into content that feels relevant, engaging, and culturally aware.
                            </p>

                            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                <p className="mt-6">
                                    My background in agency life allowed me to experience communication from multiple angles, including ATL and BTL campaigns, digital storytelling, and social responsibility projects. Over time, I naturally moved into roles that combine creativity with coordination, managing projects from concept to execution while working closely with creative teams and clients.
                                </p>
                                <p className="mt-6">
                                    Currently, I work as the Social Media Coordinator at <span className="text-white font-semibold">Frezya Hotel</span>, leading the brand’s digital presence and content strategy. I focus on creating narratives that strengthen brand identity while building genuine connections with audiences.
                                </p>
                                <p className="mt-6">
                                    I am inspired by storytelling in all forms, digital trends, and the way people interact with brands in everyday life. I believe strong communication is built on insight, creativity, and authenticity. I aim to create work that is not only seen but remembered.
                                </p>
                            </div>

                            <button
                                onClick={() => setIsExpanded(!isExpanded)}
                                className="mt-1 text-sm font-bold tracking-widest text-white hover:text-deep-red transition-colors duration-300 uppercase border-b border-white hover:border-deep-red pb-1"
                            >
                                {isExpanded ? 'See Less' : 'See More'}
                            </button>
                        </div>
                    </motion.div>

                    {/* Core Competencies - Moved Below and Horizontal */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="w-full"
                    >
                        <h2 className="text-sm font-bold tracking-[0.3em] text-deep-red mb-10 text-center uppercase">Core Competencies</h2>

                        <div className="flex flex-wrap justify-center gap-4 max-w-5xl mx-auto">
                            {skills.map((skill, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: 0.05 * index }}
                                    className="flex items-center space-x-2 px-6 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-deep-red/20 hover:border-deep-red/50 transition-all duration-300"
                                >
                                    <div className="w-1.5 h-1.5 bg-deep-red rounded-full"></div>
                                    <span className="text-sm tracking-wide font-medium">{skill}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
