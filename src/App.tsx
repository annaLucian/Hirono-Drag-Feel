import '@/style/App.css';
import { type CSSProperties, useEffect, useRef, useState } from 'react';
import Header from '@components/Header';
import Footer from '@components/Footer';
import LandingScreen from '@components/screens/LandingScreen';
import EmotionBoard from '@components/screens/EmotionBoard';
import bgDesktop from '@/assets/home/bg.jpg';
import bgMobile from '@/assets/home/bg-mobile.jpg';
import bgBoard from '@/assets/board/bg-board.jpg';
import MobileMatchModal from '@/components/board/MobileMatchModal';
import emotionZonesData from '@/data/emotionZones.json';

const EXIT_DURATION_MS = 220;
const FIGURE_IDS_ORDER: string[] = emotionZonesData.zones.map((zone) => String(zone.id));
const INITIAL_PLACEMENTS: Record<string, string | null> = Object.fromEntries(
    emotionZonesData.zones.map((zone) => [String(zone.id), null])
);

function App() {
    const [started, setStarted] = useState(false);
    const [isLeaving, setIsLeaving] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const timeoutRef = useRef<number | null>(null);
    const [featuredFigureId, setFeaturedFigureId] = useState<string | null>(FIGURE_IDS_ORDER[0] ?? null);
    const [isSelectIdMobile, setIsSelectIdMobile] = useState<string | null>(null);
    const [placements, setPlacements] = useState<Record<string, string | null>>(INITIAL_PLACEMENTS);

    const handleStart = () => {
        if (isLeaving) return;
        setIsLeaving(true);
        timeoutRef.current = window.setTimeout(() => {
            setStarted(true);
            setIsLeaving(false);
        }, EXIT_DURATION_MS);
    };

    const handleBack = () => {
        if (timeoutRef.current) {
            window.clearTimeout(timeoutRef.current);
        }
        setIsLeaving(false);
        setStarted(false);
    };

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                window.clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    const applyMatch = (figureId: string, zoneId: string): boolean => {
        const normalizedFigureId = String(figureId);
        const normalizedZoneId = String(zoneId);

        if (!normalizedFigureId || !normalizedZoneId) return false;
        if (normalizedFigureId !== normalizedZoneId) return false;
        if (placements[normalizedZoneId]) return false;

        const nextPlacements = {
            ...placements,
            [normalizedZoneId]: normalizedFigureId,
        };

        setPlacements(nextPlacements);

        const placedSet = new Set(Object.values(nextPlacements).filter((id): id is string => Boolean(id)));
        const nextFeaturedId = FIGURE_IDS_ORDER.find((id) => !placedSet.has(id)) ?? null;
        setFeaturedFigureId(nextFeaturedId);

        return true;
    };

    const bgStyle = !started
        ? ({
              '--bg-mobile': `url(${bgMobile})`,
              '--bg-desktop': `url(${bgDesktop})`,
          } as CSSProperties)
        : { backgroundImage: `url(${bgBoard})`, backgroundSize: 'contain', backgroundRepeat: 'repeat' };

    return (
        <div
            style={bgStyle}
            className={`min-h-screen w-full bg-position-[30%_center] bg-no-repeat flex flex-col justify-between transition-colors duration-300 bg-cover lg:bg-center ${
                !started ? 'hirono-portada-bg' : 'bg-white'
            }`}
        >
            <Header variant={!started ? 'home' : 'board'} onBack={handleBack} />
            {!started ? (
                <LandingScreen onStart={handleStart} isExiting={isLeaving} />
            ) : (
                <main className="flex-1 flex flex-col animate-screen-enter overflow-x-hidden">
                    <EmotionBoard
                        setIsOpen={setIsOpen}
                        figureIdsOrder={FIGURE_IDS_ORDER}
                        featuredFigureId={featuredFigureId}
                        setFeaturedFigureId={setFeaturedFigureId}
                        setIsSelectIdMobile={setIsSelectIdMobile}
                        placements={placements}
                        setPlacements={setPlacements}
                        onApplyMatch={applyMatch}
                    />
                </main>
            )}
            {!started ? <Footer isBoard={true} /> : <Footer isBoard={false} />}
            <div className="lg:hidden">
                <MobileMatchModal
                    isOpen={isOpen}
                    setIsOpen={setIsOpen}
                    isSelectIdMobile={isSelectIdMobile}
                    placements={placements}
                    onConfirmMatch={applyMatch}
                />
            </div>
        </div>
    );
}

export default App;
