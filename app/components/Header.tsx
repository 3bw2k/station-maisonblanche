'use client'
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { links } from "@/lib/data";
import Image from "next/image";
import SeasonalBanner from "./SeasonalBanner";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <>
            {/* Header full width fixed top */}
            <nav className="sticky top-0 left-0 right-0 z-50 transition-all duration-300">
                <div className="bg-white/95 backdrop-blur-sm shadow-md border-b border-gray-200">
                    <div className="px-4 sm:px-6 py-4 flex items-center justify-between gap-2 min-[1100px]:gap-0 max-w-7xl mx-auto">
                        {/* Section 1: Logo à gauche */}
                        <div className="flex items-center max-[1099px]:min-w-0">
                            <Link href="/" className="flex items-center max-[1099px]:min-w-0 space-x-2 sm:space-x-3 text-black text-xl md:text-2xl font-semibold hover:text-gray-600 transition-colors relative">
                                <div className="relative max-[1099px]:shrink-0">
                                    <Image
                                        src="/logo-station.png"
                                        alt="Logo Station-Service Maison-Blanche"
                                        width={50}
                                        height={50}
                                        className="object-contain"
                                    />
                                </div>
                                <span className="hidden sm:block">Station-Service Maison-Blanche</span>
                                <span className="sm:hidden min-w-0 truncate text-[length:clamp(12px,calc(6.4vw_-_8.5px),20px)]">Station-Service Maison-Blanche</span>
                            </Link>
                        </div>

                        {/* Section 2: Navigation au centre (desktop) */}
                        <div className="hidden min-[1100px]:flex items-center space-x-8">
                            {links.map((link, idx) => (
                                <Link
                                    key={link.href + idx}
                                    href={link.href}
                                    className={`font-medium transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-gray-50 ${link.hideBelowXl ? 'max-xl:hidden' : ''} ${pathname === link.href ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'}`}
                                >
                                    {link.label}
                                    {link.highlight && <span aria-hidden="true" className="ml-1.5 inline-block h-2 w-2 rounded-full bg-orange-500 align-middle" />}
                                </Link>
                            ))}
                        </div>

                        {/* Section 3: CTA à droite */}
                        <div className="flex items-center space-x-4">
                            {/* <div className="hidden sm:block">
                                <OpenStatus />
                            </div> */}

                            {/* <ModernButton
                                href="/contact"
                                size="sm"
                                className="text-sm"
                                showArrow={false}
                            >
                                Contact
                            </ModernButton> */}

                            {/* Hamburger Menu Button for mobile */}
                            <div className="flex min-[1100px]:hidden">
                                <button
                                    onClick={toggleMenu}
                                    className="relative w-8 h-8 flex items-center justify-center text-gray-700"
                                    aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
                                >
                                    <motion.span
                                        className="block absolute h-0.5 w-6 bg-gray-700"
                                        initial={false}
                                        animate={isOpen ? { rotate: 45, y: 0 } : { rotate: 0, y: -8 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                    <motion.span
                                        className="block absolute h-0.5 w-6 bg-gray-700"
                                        initial={false}
                                        animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                    <motion.span
                                        className="block absolute h-0.5 w-6 bg-gray-700"
                                        initial={false}
                                        animate={isOpen ? { rotate: -45, y: 0 } : { rotate: 0, y: 8 }}
                                        transition={{ duration: 0.3 }}
                                    />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Menu mobile */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="min-[1100px]:hidden bg-white border-b border-gray-200 shadow-lg"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div className="px-6 py-4 space-y-3">
                                {links.map((link, idx) => (
                                    <Link
                                        key={link.href + idx}
                                        href={link.href}
                                        className={`block font-medium transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-gray-50 ${pathname === link.href ? 'text-orange-500' : 'text-gray-700 hover:text-orange-500'}`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.label}
                                        {link.highlight && <span aria-hidden="true" className="ml-1.5 inline-block h-2 w-2 rounded-full bg-orange-500 align-middle" />}
                                    </Link>
                                ))}
                                {/* OpenStatus in mobile menu since it's hidden in header for mobile */}
                                {/* <div className="pt-2 border-t border-gray-100">
                                    <OpenStatus />
                                </div> */}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Bandeau d'annonce : juste sous la barre de navigation (et sous le menu mobile quand il est ouvert) */}
                <SeasonalBanner />
            </nav>
        </>
    );
}
