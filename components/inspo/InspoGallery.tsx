'use client';

import React from 'react';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function InspoGallery() {
    const [activeCard, setActiveCard] = React.useState<number | null>(null);

    const images = [
        {
            src: "/images/inspo/Bill bernbach.jpg",
            alt: "Bill Bernbach",
            span: "col-span-1 row-span-1",
            desc: "I am inspired by Bill Bernbach because he created a revolutionary language in advertising that showed creativity, sincerity, and the power of a strong idea above everything else."
        },
        {
            src: "/images/inspo/Irving Penn.jpg",
            alt: "Irving Penn",
            span: "col-span-1 row-span-1",
            desc: "I take inspiration from Irving Penn because he masterfully reflects the power within simplicity and the timeless aesthetic created by details."
        },
        {
            src: "/images/inspo/Paula Green.jpg",
            alt: "Paula Green",
            span: "col-span-1 row-span-1",
            desc: "I am inspired by Paula Green in feminist advertising because she makes it possible to create more authentic and powerful stories through equal, inclusive, and stereotype-challenging narratives."
        },
        {
            src: "/images/inspo/simon-diebold-v3.png",
            alt: "Simon Diebold",
            span: "col-span-1 row-span-1",
            desc: "I am inspired by Simon Diebold because he merges typography, motion, and digital aesthetics with an innovative and experimental visual language."
        },
        {
            src: "/images/inspo/anne boleyn.jpg",
            alt: "Anne Boleyn",
            span: "col-span-1 row-span-1",
            desc: "I am inspired by Anne Boleyn because of her intelligence, strong character, and her ability to create influence despite the strict rules of her era."
        },
        {
            src: "/images/inspo/catherine tthe great.jpg",
            alt: "Catherine the Great",
            span: "col-span-1 row-span-1",
            desc: "I admire Catherine the Great because of her visionary leadership, strength, and courage to create change, leaving a significant mark in history."
        },
        {
            src: "/images/inspo/jason pollock.jpg",
            alt: "Jackson Pollock",
            span: "col-span-1 row-span-1",
            desc: "I take inspiration from Pollock because his works make me feel freedom, the rhythm within chaos, and pure emotion."
        },
        {
            src: "/images/inspo/klimt.jpg",
            alt: "Gustav Klimt",
            span: "col-span-1 row-span-1",
            desc: "I am inspired by Gustav Klimt’s Death and Life because it brings together the colorful, dynamic energy of life and the inevitable presence of death through a powerful contrast and symbolic narrative."
        },
        {
            src: "/images/inspo/paul klee.jpg",
            alt: "Paul Klee",
            span: "col-span-1 row-span-1",
            desc: "I admire Paul Klee because his works combine childlike simplicity with deep meaning, activating imagination and intuition."
        },
        {
            src: "/images/inspo/stefan seigmaster.jpg",
            alt: "Stefan Sagmeister",
            span: "col-span-1 row-span-1",
            desc: "I am inspired by Stefan Sagmeister because he combines emotion, courage, and personal stories with a strong and experimental design language."
        },
        {
            src: "/images/inspo/vivienne westwood.jpg",
            alt: "Vivienne Westwood",
            span: "col-span-1 row-span-1",
            desc: "I am drawn to Vivienne Westwood and punk culture because they represent breaking rules, individuality, and bold self-expression."
        },
        {
            src: "/images/inspo/andy-warhol.jpg",
            alt: "Andy Warhol",
            span: "col-span-1 row-span-1",
            desc: "I’m inspired by Andy Warhol because, as an advertising-minded artist, he cleverly analyzed pop culture and turned ordinary objects and icons into art, transforming both marketing and art itself."
        },
    ];

    return (
        <section id="inspo" className="py-20 bg-deep-black text-white">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-sm font-bold tracking-[0.3em] text-deep-red mb-2 uppercase">Inspiration</h2>

                </motion.div>

                <div className="grid grid-cols-2 md:grid-cols-6 gap-2 auto-rows-[250px] max-w-6xl mx-auto">
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            viewport={{ once: true }}
                            className={`relative overflow-hidden rounded-lg group ${img.span} border transition-colors duration-300 ${activeCard === index ? 'border-white' : 'border-transparent'}`}
                            onClick={() => setActiveCard(activeCard === index ? null : index)}
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className={`object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0 ${activeCard === index ? 'opacity-10' : 'opacity-100'}`}
                            />

                            {activeCard === index && (
                                <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-between text-center overflow-hidden p-2">
                                    <div className="flex-1 flex items-center justify-center w-full h-full overflow-hidden">
                                        <p className={`text-white font-medium ${img.desc.length > 180 ? 'text-[9px] leading-tight' :
                                            img.desc.length > 120 ? 'text-[10px] leading-tight' :
                                                'text-xs leading-relaxed'
                                            }`}>
                                            {img.desc}
                                        </p>
                                    </div>
                                    <div className="w-full pt-2 pb-1 bg-transparent flex items-end justify-center cursor-pointer shrink-0">
                                        <span className="text-white text-[10px] font-bold tracking-[0.2em] uppercase border-b border-transparent hover:text-deep-red hover:border-deep-red pb-0.5 transition-colors duration-300">Back</span>
                                    </div>
                                </div>
                            )}

                            {/* Hover Overlay with Button (only if not active) */}
                            {activeCard !== index && (
                                <>
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300 pointer-events-none"></div>
                                    <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center cursor-pointer">
                                        <span className="text-white text-xs font-bold tracking-[0.2em] uppercase border-b border-transparent hover:text-deep-red hover:border-deep-red pb-1 transition-colors duration-300">See More</span>
                                    </div>
                                </>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
