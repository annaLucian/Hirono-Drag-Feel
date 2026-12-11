import { useState } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import BoardItem from './BoardItem';
import DropZonesGridDesktop from './DropZonesGridDesktop';
import DragItems from './DragImgs';
import emotionZonesData from '@/data/emotionZones.json';
import type { EmotionBoardProps } from '@/types/emotionBoardProps';
import imgNumberOne from '@/assets/icons/number-one.png';
import imgNumberTwo from '@/assets/icons/number-two.png';
import imgNumberThree from '@/assets/icons/number-three.png';
import MobileAlbumPreview from '@/components/board/MobileAlbumPreview';
import CompletionModal from '@/components/board/CompletionModal';

const INITIAL_PLACEMENTS: Record<string, string | null> = Object.fromEntries(
    emotionZonesData.zones.map((zone) => [String(zone.id), null])
);

const Board = ({
    setIsOpen,
    figureIdsOrder,
    featuredFigureId,
    setFeaturedFigureId,
    setIsSelectIdMobile,
    placements,
    setPlacements,
    onApplyMatch,
}: EmotionBoardProps) => {
    const [isCompletionModalDismissed, setIsCompletionModalDismissed] = useState(false);

    const currentPlacements = placements ?? INITIAL_PLACEMENTS;
    const totalZones = emotionZonesData.zones.length;
    const placedCount = Object.values(currentPlacements).filter((id): id is string => Boolean(id)).length;
    const isAllCompleted = totalZones > 0 && placedCount === totalZones;
    const isCompletionModalOpen = isAllCompleted && !isCompletionModalDismissed;

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        })
    );

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over) return;

        const draggedFigureId = active.data.current?.figureId as string | undefined;
        const targetZoneId = over.data.current?.zoneId as string | undefined;

        if (!draggedFigureId || !targetZoneId) return;

        const matched = onApplyMatch ? onApplyMatch(draggedFigureId, targetZoneId) : false;

        if (matched && totalZones > 0 && placedCount + 1 === totalZones) {
            setIsCompletionModalDismissed(false);
        }
    };

    const handleReset = () => {
        setPlacements?.(INITIAL_PLACEMENTS);
        setFeaturedFigureId?.(figureIdsOrder?.[0] ?? null);
        setIsCompletionModalDismissed(false);
        setIsSelectIdMobile?.(null);
    };

    return (
        <>
            <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
                <BoardItem
                    children={
                        <DragItems
                            setIsOpen={setIsOpen}
                            placements={currentPlacements}
                            featuredFigureId={featuredFigureId}
                            onOpen={() => setIsCompletionModalDismissed(false)}
                            setIsSelectIdMobile={setIsSelectIdMobile}
                        />
                    }
                    imgElement={imgNumberOne}
                    title="Cada Hirono es un estado de ánimo. ¿Cuál arrastraras primero?."
                    isDrag={true}
                />
                <div className="hidden lg:block">
                    <BoardItem
                        children={<DropZonesGridDesktop placements={currentPlacements} />}
                        imgElement={imgNumberTwo}
                        title="Arrastra aquí cada figura en cada emocion!!."
                        isDrag={false}
                    />
                </div>
            </DndContext>

            <div className="lg:hidden">
                <BoardItem
                    children={<MobileAlbumPreview placements={currentPlacements} />}
                    imgElement={imgNumberThree}
                    title="Tu colección va creciendo: emociones desbloqueadas."
                />
            </div>

            <CompletionModal
                isOpen={isCompletionModalOpen}
                totalCount={totalZones}
                onClose={() => setIsCompletionModalDismissed(true)}
                onReset={handleReset}
            />
        </>
    );
};

export default Board;
