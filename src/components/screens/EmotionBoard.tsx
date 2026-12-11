import Board from '../board/Board';
import Hero from '../board/Hero';
import type { EmotionBoardProps } from '@/types/emotionBoardProps';

const EmotionBoard = ({
    setIsOpen,
    figureIdsOrder,
    featuredFigureId,
    setFeaturedFigureId,
    setIsSelectIdMobile,
    placements,
    setPlacements,
    onApplyMatch,
}: EmotionBoardProps) => {
    return (
        <>
            <Hero />
            <Board
                setIsOpen={setIsOpen}
                figureIdsOrder={figureIdsOrder}
                featuredFigureId={featuredFigureId}
                setFeaturedFigureId={setFeaturedFigureId}
                setIsSelectIdMobile={setIsSelectIdMobile}
                placements={placements}
                setPlacements={setPlacements}
                onApplyMatch={onApplyMatch}
            />
        </>
    );
};

export default EmotionBoard;
