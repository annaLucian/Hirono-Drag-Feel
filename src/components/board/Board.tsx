import { useState } from 'react';
import { DndContext, PointerSensor, useSensor, useSensors, type DragEndEvent } from '@dnd-kit/core';
import BoardItem from './BoardItem';
import DropZonesGridDesktop from './DropZonesGridDesktop';
import DragItems from './DragImgs';
import emotionZonesData from '@/data/emotionZones.json';
import type { ModalControlProps } from '@/types/modalControlProps';
import imgNumberOne from '@/assets/icons/number-one.png';
import imgNumberTwo from '@/assets/icons/number-two.png';
import imgNumberThree from '@/assets/icons/number-three.png';
import MobileAlbumPreview from '@/components/board/MobileAlbumPreview';
import CompletionModal from '@/components/board/CompletionModal';

const FIGURE_IDS_ORDER: string[] = emotionZonesData.zones.map((zone) => String(zone.id));

const INITIAL_PLACEMENTS: Record<string, string | null> = Object.fromEntries(
    emotionZonesData.zones.map((zone) => [String(zone.id), null])
);

const Board = ({ setIsOpen }: ModalControlProps) => {
    const [placements, setPlacements] = useState<Record<string, string | null>>(INITIAL_PLACEMENTS);
    const [featuredFigureId, setFeaturedFigureId] = useState<string | null>(FIGURE_IDS_ORDER[0] ?? null);
    const [isCompletionModalDismissed, setIsCompletionModalDismissed] = useState(false);

    const totalZones = emotionZonesData.zones.length;
    const placedCount = Object.values(placements).filter((id): id is string => Boolean(id)).length;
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
        if (draggedFigureId !== targetZoneId) return;
        if (placements[targetZoneId]) return;

        const nextPlacements = {
            ...placements,
            [targetZoneId]: draggedFigureId,
        };

        setPlacements(nextPlacements);

        // Siguiente figura aún no colocada
        const placedSet = new Set(Object.values(nextPlacements).filter((id): id is string => Boolean(id)));
        const nextFeaturedId = FIGURE_IDS_ORDER.find((id) => !placedSet.has(id)) ?? null;
        setFeaturedFigureId(nextFeaturedId);

        const nextPlacedCount = placedSet.size;
        if (totalZones > 0 && nextPlacedCount === totalZones) {
            setIsCompletionModalDismissed(false);
        }
    };

    const handleReset = () => {
        setPlacements(INITIAL_PLACEMENTS);
        setFeaturedFigureId(FIGURE_IDS_ORDER[0] ?? null);
        setIsCompletionModalDismissed(false);
    };

    return (
        <>
            <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
                <BoardItem
                    children={
                        <DragItems
                            setIsOpen={setIsOpen}
                            placements={placements}
                            featuredFigureId={featuredFigureId}
                            onOpen={() => setIsCompletionModalDismissed(false)}
                        />
                    }
                    imgElement={imgNumberOne}
                    title="Cada Hirono es un estado de ánimo. ¿Cuál arrastraras primero?."
                    isDrag={true}
                />
                <div className="hidden lg:block">
                    <BoardItem
                        children={<DropZonesGridDesktop placements={placements} />}
                        imgElement={imgNumberTwo}
                        title="Arrastra aquí cada figura en cada emocion!!."
                        isDrag={false}
                    />
                </div>
            </DndContext>

            <div className="lg:hidden">
                <BoardItem
                    children={<MobileAlbumPreview />}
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
