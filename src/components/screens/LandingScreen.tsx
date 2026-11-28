import AnimatedSpring from '@/components/home/AnimatedSpring';
import Button from '@components/Button';
import { type LandingScreenProps } from '@/types/landingScreenProps';

const LandingScreen = ({ onStart, isExiting = false }: LandingScreenProps) => {
    return (
        <main
            className={`flex-1 flex flex-col items-center justify-center pt-8 px-4 ${
                isExiting ? 'animate-screen-exit pointer-events-none' : 'animate-screen-enter'
            }`}
        >
            <AnimatedSpring />
            <Button
                onClick={onStart}
                icon={'→'}
                className="animate-stamp-nudge group relative overflow-hidden inline-flex items-center justify-center px-20 py-2 rounded-[3px] bg-white text-md text-black border-2 border-black font-bold  uppercase tracking-[0.14em] shadow-[4px_4px_0px_#000000] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#000000] transition-all duration-150 cursor-pointer select-none lg:text-lg"
            />
        </main>
    );
};

export default LandingScreen;
