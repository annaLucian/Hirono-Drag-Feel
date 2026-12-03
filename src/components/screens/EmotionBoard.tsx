import Board from '../board/Board';
import Hero from '../board/Hero';
import type { ModalControlProps } from '@/types/modalControlProps';

const EmotionBoard = ({ setIsOpen }: ModalControlProps) => {
    return (
        <>
            <Hero />
            <Board setIsOpen={setIsOpen} />
        </>
    );
};

export default EmotionBoard;
