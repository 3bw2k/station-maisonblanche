import HeroSection from '@/app/components/HeroSection';
import HomeRestOfPage from '@/app/components/HomeRestOfPage';
import { isNewYearHome } from '@/lib/new-year';
import { currentSeason } from '@/lib/season';

// La page est refaite au plus une fois par heure : la photo change de saison sans remise en ligne.
export const revalidate = 3600;

export default function Home() {
    return (
        <main>
            <HeroSection winter={currentSeason() === 'winter'} newYearAtRender={isNewYearHome()} />
            <HomeRestOfPage />
        </main>
    );
}