import Board from '../board/Board';
import Hero from '../board/Hero';
const EmotionBoard = ({ setIsOpen }) => {
    return (
        <>
            <Hero />
            <Board setIsOpen={setIsOpen} />
        </>
    );
};

export default EmotionBoard;
