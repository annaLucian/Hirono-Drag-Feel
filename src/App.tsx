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

const EXIT_DURATION_MS = 220;

function App() {
    const [started, setStarted] = useState(false);
    const [isLeaving, setIsLeaving] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const timeoutRef = useRef<number | null>(null);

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
                    <EmotionBoard setIsOpen={setIsOpen} />
                </main>
            )}
            {!started ? <Footer isBoard={true} /> : <Footer isBoard={false} />}
            <div className="lg:hidden">
                <MobileMatchModal isOpen={isOpen} setIsOpen={setIsOpen} />
            </div>
        </div>
    );
}

export default App;
