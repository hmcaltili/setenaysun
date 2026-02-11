'use client';

import { Github, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Footer() {
    return (
        <footer id="contact" className="bg-deep-black pt-10 pb-6 text-white border-t border-white/10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 items-stretch">

                    <div className="flex flex-col justify-center">
                        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 max-w-3xl hover:text-deep-red transition-colors duration-300 cursor-default leading-none">
                            LET’S CREATE <br /> SOMETHING MEANINGFUL
                        </h2>
                    </div>

                    <div className="flex flex-col justify-end items-end space-y-6 h-full">
                        <div className="relative w-full max-w-sm aspect-[3/1] rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 opacity-80 hover:opacity-100">
                            <Image
                                src="/images/map.png"
                                alt="Location Map"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-deep-black/50 to-transparent"></div>
                        </div>

                        <div className="flex flex-col items-end space-y-4 w-full max-w-sm">
                            <div className="flex items-center space-x-4 text-right justify-end w-full">
                                <div className="text-right">
                                    <p className="text-xl font-light">Beşiktaş, İstanbul</p>
                                </div>
                                <MapPin className="text-deep-red w-6 h-6 shrink-0" />
                            </div>

                            <div className="flex space-x-6 justify-end w-full">
                                <SocialLink href="https://www.instagram.com/setenayysun/" icon={<Instagram />} label="Instagram" />
                                <SocialLink href="https://www.linkedin.com/in/setenay-sun-531717236?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" icon={<Linkedin />} label="LinkedIn" />
                                <SocialLink href="mailto:setenaysunn@outlook.com" icon={<Mail />} label="Email" />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-4 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-widest">
                    <p>© {new Date().getFullYear()} Setenay Sun. All rights reserved.</p>
                    <p className="mt-2 md:mt-0">Designed & Developed by Antigravity</p>
                </div>
            </div>
        </footer>
    );
}

function SocialLink({ href, icon, label }: { href: string, icon: React.ReactNode, label: string }) {
    return (
        <motion.a
            href={href}
            whileHover={{ y: -5, color: '#8a0000' }}
            className="text-white transition-colors p-2 bg-white/5 rounded-full hover:bg-white/10"
            aria-label={label}
        >
            {icon}
        </motion.a>
    );
}
