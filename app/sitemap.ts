import type { MetadataRoute } from "next";
import { activePromotions } from "@/lib/promotions";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://station-maisonblanche.ch";

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${baseUrl}/services`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${baseUrl}/shop`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${baseUrl}/lavage`,
            lastModified: new Date(),
            changeFrequency: "monthly",
            priority: 0.8,
        },
        // La page Offres n’est listée que lorsqu’une offre est en cours.
        ...(activePromotions.length > 0 ? [
            {
                url: `${baseUrl}/offres`,
                lastModified: new Date(),
                changeFrequency: "weekly",
                priority: 0.8,
            },
        ] as const : []),
        {
            url: `${baseUrl}/contact`,
            lastModified: new Date(),
            changeFrequency: "yearly",
            priority: 0.7,
        },
    ];
}
