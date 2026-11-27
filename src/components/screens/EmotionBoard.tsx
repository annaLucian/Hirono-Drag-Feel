import Button from '@components/Button';
import { type EmotionBoardProps } from '@/types/emotionBoardProps';

const EmotionBoard = ({ onBack }: EmotionBoardProps) => {
    return (
        <section className="w-full max-w-4xl flex flex-col items-center gap-6">
            <div className="w-full flex items-center justify-between gap-2">
                <Button
                    onClick={onBack}
                    className="animate-stamp-nudge-back text-5xl px-2 py2 tracking-[0.14em]  hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#000000] transition-all duration-150 cursor-pointer select-none lg:text-lg"
                >
                    ←
                </Button>
                <span className="">ʕ•ᴥ•ʔ Ordena emociones con Hirono.</span>
            </div>
            <div>
                <h1 className="text-xl font-bold text-center pb-2">Encaja cada figura con el sentimiento correcto.</h1>
                <span className="">Toma la figura destacada y suéltala sobre la card que coincida con ella</span>
            </div>
            <div className="w-full min-h-64 border-2 border-dashed border-black/30 rounded p-6 flex items-center justify-center">
                <p>Zona de personajes y emociones</p>
            </div>
        </section>
    );
};

export default EmotionBoard;
