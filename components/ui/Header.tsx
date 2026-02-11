import Link from 'next/link';
import { cn } from '@/lib/utils'; // We might need a utility for class names, or just use template literals for now if utils doesn't exist.

// Simple class utility if not present
function classNames(...classes: (string | undefined | null | false)[]) {
    return classes.filter(Boolean).join(' ');
}

export default function Header() {
    const navItems = [
        { name: 'WORKS', href: '#works' },
        { name: 'ABOUT', href: '#about' },
        { name: 'INSPO', href: '#inspo' },
        { name: 'CONTACT', href: '#contact' },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-[100] flex justify-between items-center px-6 py-6 md:px-12 backdrop-blur-sm bg-deep-black/50 mix-blend-difference text-pure-white">
            <Link
                href="/"
                className="text-sm font-bold tracking-widest uppercase opacity-0 pointer-events-none md:opacity-100 md:pointer-events-auto hover:text-deep-red transition-colors duration-300"
            >
                SETENAY SUN
            </Link>

            <nav>
                <ul className="flex space-x-8 md:space-x-12">
                    {navItems.map((item) => (
                        <li key={item.name}>
                            <Link
                                href={item.href}
                                className="text-xs md:text-sm font-medium tracking-[0.2em] hover:text-deep-red transition-colors duration-300"
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="hidden md:flex justify-end w-[150px]">
                <Link
                    href="/Setenay_Sun_Cv.pdf"
                    download="Setenay_Sun_Cv.pdf"
                    target="_blank"
                    className="group flex items-center px-5 py-2 border border-white/30 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-deep-red hover:border-deep-red transition-all duration-300"
                >
                    <span>My Resume</span>
                    <span className="w-0 overflow-hidden opacity-0 group-hover:w-4 group-hover:opacity-100 group-hover:ml-2 transition-all duration-300 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                            <polyline points="7 10 12 15 17 10" />
                            <line x1="12" y1="15" x2="12" y2="3" />
                        </svg>
                    </span>
                </Link>
            </div>
        </header>
    );
}
