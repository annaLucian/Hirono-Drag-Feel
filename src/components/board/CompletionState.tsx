import Button from '@/components/Button';
import type { CompletionStateProps } from '@/types/completionStateProps';
import imgCompletion from '@/assets/board/img-hirono1.png';
import imgArrow from '@/assets/board/img-hirono2.png';

const CompletionState = ({ onOpen }: CompletionStateProps) => {
    return (
        <div className="flex flex-col justify-center  items-center md:flex-row">
            <img src={imgCompletion} alt="" className="w-30 md:w-60" />
            <div className="text-center">
                <p className="py-6 text-center text-md font-black uppercase tracking-wide text-white [text-shadow:-2px_-2px_0_#000,2px_-2px_0_#000,-2px_2px_0_#000,2px_2px_0_#000] lg:text-2xl">
                    ¡Todas las figuras están colocadas!
                </p>
                <Button
                    onClick={onOpen}
                    className="cursor-pointer rounded-lg border-2 border-black bg-white px-16 py-2 text-sm font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_#000000] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                >
                    Ver opciones
                </Button>
                <img src={imgArrow} alt="" className="h-10 rotate-342 mt-8 ml-8 md:h-15 md:rotate-335 md:mt-15" />
            </div>
        </div>
    );
};

export default CompletionState;
