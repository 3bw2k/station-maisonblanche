'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Wrench, ArrowRight, UserPlus, QrCode, Download, MapPin } from 'lucide-react';
import Image from 'next/image';
import QrCodeModal from '@/app/components/QrCodeModal';

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function ContactContent() {
    const [isQrOpen, setIsQrOpen] = useState<boolean>(false);

    const handleAddContact = async (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (typeof window !== 'undefined' && navigator.canShare) {
            try {
                const res = await fetch('/api/vcard');
                const vcardText = await res.text();
                const file = new File([vcardText], 'station-maisonblanche.vcf', { type: 'text/vcard' });
                if (navigator.canShare({ files: [file] })) {
                    e.preventDefault();
                    await navigator.share({
                        files: [file],
                        title: 'Station-Service Maison-Blanche',
                    });
                }
            } catch {
                // Fallback direct navigation
            }
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 pt-20 sm:pt-24 md:pt-24 pb-24">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* --- HEADER --- */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-3xl mb-12"
                >
                    <p className="text-orange-500 font-medium tracking-wide text-sm uppercase mb-3">Nous trouver</p>
                    <h1 className="text-4xl md:text-6xl font-medium text-[--color-brand-dark] tracking-tight mb-6">
                        Venez nous rendre visite.
                    </h1>
                    <p className="text-lg text-slate-500">
                        Passez nous voir à Chancy ou contactez-nous directement pour toute question.
                    </p>
                </motion.div>

                {/* --- LAYOUT BENTO CONTACT --- */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                    {/* COLONNE GAUCHE : INFOS DIRECTES */}
                    <motion.div
                        className="flex flex-col gap-6"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                    >

                        {/* Carte Contact Direct */}
                        <motion.div variants={itemVariants} className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-slate-200 flex-1">
                            <h3 className="text-xl font-medium text-[--color-brand-dark] mb-8">Nous contacter</h3>

                            <div className="flex items-center gap-5 mb-8">
                                <div className="bg-orange-50 w-12 h-12 flex items-center justify-center rounded-2xl shrink-0">
                                    <Phone size={20} className="text-orange-500" />
                                </div>
                                <div className="overflow-hidden">
                                    <p className="text-sm text-slate-400 mb-1">Téléphone</p>
                                    <a href="tel:+41227561522" className="text-lg font-medium text-[--color-brand-dark] hover:text-orange-500 transition-colors block truncate">+41 22 756 15 22</a>
                                </div>
                            </div>

                            <div className="flex items-center gap-5">
                                <div className="bg-orange-50 w-12 h-12 flex items-center justify-center rounded-2xl shrink-0">
                                    <Mail size={20} className="text-orange-500" />
                                </div>
                                <div className="overflow-hidden w-full">
                                    <p className="text-sm text-slate-400 mb-1">E-mail</p>
                                    <a href="mailto:contact@station-maisonblanche.ch" title="contact@station-maisonblanche.ch" className="text-base font-medium text-[--color-brand-dark] hover:text-orange-500 transition-colors block truncate">
                                        contact@station-maisonblanche.ch
                                    </a>
                                </div>
                            </div>
                        </motion.div>

                        {/* Carte de Visite Digitale (Bento Blanc & Orange) */}
                        <motion.div variants={itemVariants} className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-slate-200 flex-1 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 p-2.5 relative flex items-center justify-center shrink-0">
                                        <Image
                                            src="/logo-station.png"
                                            alt="Logo Station Maison-Blanche"
                                            width={32}
                                            height={32}
                                            className="object-contain"
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-medium text-[--color-brand-dark]">Ajouter aux contacts</h3>
                                    </div>
                                </div>
                                <p className="text-slate-500 text-base leading-relaxed mb-6">
                                    Enregistrez en 1 clic la Station-Service Maison-Blanche dans le carnet d&apos;adresses de votre smartphone avec logo, téléphone et GPS.
                                </p>
                            </div>

                            <div className="flex flex-col gap-3">
                                <a
                                    href="/api/vcard"
                                    onClick={handleAddContact}
                                    className="w-full py-3.5 px-5 rounded-full bg-orange-500 hover:bg-orange-600 active:scale-[0.98] text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm shadow-orange-500/20 transition-all cursor-pointer"
                                >
                                    <UserPlus size={16} />
                                    Ajouter aux contacts
                                </a>
                                <button
                                    onClick={() => setIsQrOpen(true)}
                                    className="w-full py-2.5 px-4 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-700 font-medium text-xs flex items-center justify-center gap-2 transition-colors border border-slate-200 cursor-pointer"
                                >
                                    <QrCode size={15} className="text-orange-500" />
                                    <span>Scanner avec votre téléphone</span>
                                </button>
                            </div>
                        </motion.div>

                        {/* Carte Synergie Garage */}
                        <motion.div variants={itemVariants} className="bg-white p-8 md:p-10 rounded-[2rem] shadow-sm border border-slate-200 flex-1 flex flex-col justify-between">
                            <div>
                                <div className="flex items-center gap-5 mb-8">
                                    <div className="bg-orange-50 w-12 h-12 flex items-center justify-center rounded-2xl shrink-0">
                                        <Wrench size={20} className="text-orange-500" />
                                    </div>
                                    <h3 className="text-xl font-medium text-[--color-brand-dark]">Besoin d&apos;un mécanicien ?</h3>
                                </div>
                                <p className="text-slate-500 text-base leading-relaxed mb-8">
                                    Pour l&apos;entretien, les réparations ou les pneus, découvrez l&apos;expertise de notre garage partenaire, juste à côté.
                                </p>
                            </div>
                            <a
                                href="https://garage-maisonblanche.ch"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center w-full gap-2 bg-slate-50 hover:bg-orange-50 text-[--color-brand-dark] hover:text-orange-600 px-6 py-4 rounded-xl font-medium transition-colors border border-slate-200 hover:border-orange-100"
                            >
                                Garage Maison Blanche — réparation auto à Chancy <ArrowRight size={18} />
                            </a>
                        </motion.div>

                    </motion.div>

                    {/* COLONNE DROITE : LA CARTE */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-2 h-[500px] lg:h-auto rounded-[2rem] overflow-hidden shadow-sm border border-slate-200 bg-white relative min-h-[500px]"
                    >
                        {/* OpenStreetMap, sans le pistage de Google. Le lien la recouvre : la page défile sans être retenue par la carte. */}
                        <iframe
                            src="https://www.openstreetmap.org/export/embed.html?bbox=5.98243%2C46.15419%2C5.99243%2C46.15919&layer=mapnik&marker=46.15669%2C5.98743"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            loading="lazy"
                            tabIndex={-1}
                            title="Carte : Station-Service Maison-Blanche SA, Route de Chancy 500, 1284 Chancy, Genève"
                            className="absolute inset-0"
                        ></iframe>
                        <a
                            href="https://maps.app.goo.gl/WKU8p8fe4wCEhn2t6"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute inset-0 flex items-start justify-end p-4 rounded-[2rem] focus-visible:-outline-offset-4"
                        >
                            <span className="btn-primary shadow-lg">
                                <MapPin size={18} />
                                Ouvrir dans Google Maps
                            </span>
                        </a>
                    </motion.div>

                </div>
            </div>

            {/* Modals */}
            <QrCodeModal isOpen={isQrOpen} onClose={() => setIsQrOpen(false)} />
        </main>
    );
}
