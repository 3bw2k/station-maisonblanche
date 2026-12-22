import type { Metadata } from "next";
import LavageContent from "./LavageContent";

export const metadata: Metadata = {
    title: "Lavage Auto — Haute Pression & Aspirateur en Libre-Service à Chancy",
    description:
        "Centre de lavage en libre-service à Chancy (Genève). Une piste haute pression avec 6 programmes. Un poste d'aspiration. Ouvert 7/7 de 06h00 à 22h00. Paiement par pièces en francs suisses (CHF).",
    keywords: [
        "lavage auto Chancy",
        "lavage haute pression Genève",
        "lavage libre-service",
        "aspirateur voiture Chancy",
        "station lavage Genève",
        "nettoyage voiture Chancy",
        "lavage auto 7j/7",
        "piste haute pression",
        "Station-Service Maison-Blanche lavage",
        "centre lavage Genève campagne",
    ],
    openGraph: {
        title: "Lavage Auto — Haute Pression & Aspirateur | Station-Service Maison-Blanche",
        description:
            "Une piste haute pression et un poste d'aspiration en libre-service. Ouvert 7/7 de 06h00 à 22h00 à Chancy, Genève.",
        url: "https://station-maisonblanche.ch/lavage",
        images: [
            {
                url: "/og/lavage.jpg",
                width: 1200,
                height: 630,
                alt: "Piste de lavage haute pression Station-Service Maison-Blanche, Chancy",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Lavage Auto | Station-Service Maison-Blanche — Chancy, Genève",
        description:
            "Une piste haute pression, 6 programmes, aspirateur industriel. Ouvert 7/7 de 06h00 à 22h00.",
        images: ["/og/lavage.jpg"],
    },
    alternates: {
        canonical: "https://station-maisonblanche.ch/lavage",
    },
};

export default function LavagePage() {
    return <LavageContent />;
}