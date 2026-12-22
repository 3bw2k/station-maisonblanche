'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const OpenStatus = () => {
    const [isOpen, setIsOpen] = useState<boolean | null>(null);
    const [todayHours, setTodayHours] = useState('');

    useEffect(() => {
        const checkStatus = () => {
            // Heure de la station, pas celle du visiteur
            const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Zurich' }));
            const day = now.getDay();
            const hour = now.getHours();
            const minutes = now.getMinutes();
            const currentTimeInMinutes = hour * 60 + minutes;

            // Station-Service Maison-Blanche Shop : Lun-Ven 06:00, Sam 07:00, Dim 07:30 — Fermeture 20:30
            let openTime = 6 * 60; // Lun-Ven 06:00
            if (day === 6) openTime = 7 * 60; // Samedi 07:00
            else if (day === 0) openTime = 7 * 60 + 30; // Dimanche 07:30

            const closeTime = 20 * 60 + 30; // 20:30

            const open = currentTimeInMinutes >= openTime && currentTimeInMinutes < closeTime;
            setIsOpen(open);
            setTodayHours(`${String(Math.floor(openTime / 60)).padStart(2, '0')}:${String(openTime % 60).padStart(2, '0')}–20:30`);
        };

        checkStatus();
        const interval = setInterval(checkStatus, 60000);
        return () => clearInterval(interval);
    }, []);

    if (isOpen === null) return null;

    return (
        <div className="flex items-center space-x-2.5 bg-gray-50/50 border border-gray-100 rounded-full px-4 py-1.5 shadow-sm">
            <div className="relative flex h-2.5 w-2.5">
                <motion.span
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${isOpen ? 'bg-emerald-400' : 'bg-rose-400'
                        }`}
                />
                <span
                    className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isOpen ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}
                />
            </div>
            <span className={`text-sm font-bold tracking-wide transition-colors ${isOpen ? 'text-emerald-700' : 'text-rose-700'
                }`}>
                {isOpen ? 'OUVERT' : 'FERMÉ'}
            </span>
            <div className="h-3 w-px bg-gray-200 mx-1" />
            <span className="text-[11px] font-medium text-gray-400 font-mono">
                {todayHours}
            </span>
        </div>
    );
};

export default OpenStatus;
