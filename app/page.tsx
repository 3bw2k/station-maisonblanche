import HeroSection from '@/app/components/HeroSection';
import HomeRestOfPage from '@/app/components/HomeRestOfPage';
import { isNewYearNoteCurrent } from '@/lib/new-year-note';
import { currentSeason } from '@/lib/season';

// La page est refaite au plus une fois par heure : la photo change de saison sans remise en ligne.
export const revalidate = 3600;

export default function Home() {
    return (
        <main>
            <HeroSection winter={currentSeason() === 'winter'} newYearNote={isNewYearNoteCurrent()} />
            <HomeRestOfPage />
        </main>
    );
}