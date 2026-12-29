import type { Metadata } from "next";
import ShopContent from "./ShopContent";
import { isNewYear } from "@/lib/new-year";

// Refaite au plus une fois par heure : le bloc du réveillon s'en va sans remise en ligne.
export const revalidate = 3600;

export const metadata: Metadata = {
    title: "Le Shop — Épicerie ouverte 7/7 jusqu'à 20h30 à Chancy",
    description:
        "Épicerie indépendante ouverte 7 jours sur 7 à Chancy (Genève). Produits frais, café, viennoiseries, fleurs de saison, bouteilles de gaz, dépannage auto. Paiement par carte, TWINT et espèces (CHF/EUR).",
    keywords: [
        "épicerie Chancy",
        "shop station service",
        "épicerie ouverte dimanche Genève",
        "produits frais Chancy",
        "café croissants station",
        "Vitogaz Chancy",
        "fleurs Chancy",
        "courses dépannage Genève",
        "shop 7j/7",
        "Station-Service Maison-Blanche shop",
    ],
    openGraph: {
        title: "Le Shop — Épicerie 7/7 à Chancy | Station-Service Maison-Blanche",
        description:
            "Produits frais, café, fleurs et dépannage auto. Ouvert tous les jours jusqu'à 20h30 à Chancy, Genève.",
        url: "https://station-maisonblanche.ch/shop",
        images: [
            {
                url: "/og/shop.jpg",
                width: 1200,
                height: 630,
                alt: "Intérieur du shop épicerie Station-Service Maison-Blanche à Chancy",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Le Shop — Épicerie 7/7 à Chancy | Station-Service Maison-Blanche",
        description:
            "Produits frais, café, fleurs et dépannage auto. Ouvert tous les jours jusqu'à 20h30.",
        images: ["/og/shop.jpg"],
    },
    alternates: {
        canonical: "https://station-maisonblanche.ch/shop",
    },
};

export default function ShopPage() {
    return <ShopContent newYearAtRender={isNewYear()} />;
}