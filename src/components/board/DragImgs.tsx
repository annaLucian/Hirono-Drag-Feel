import emotionZonesData from '@/data/emotionZones.json';
import CompletionState from '@/components/board/CompletionState';
import type { DragElementsProps } from '@/types/dragElementsProps';
import type { DragItemsProps } from '@/types/dragItemsProps';
import DraggableFigure from './DraggableFigure';

const DragItems = ({ setIsOpen, placements = {}, onOpen, featuredFigureId, setIsSelectIdMobile }: DragItemsProps) => {
    const placedFigureIds = new Set(Object.values(placements).filter((id) => Boolean(id)));

    const dragElements: DragElementsProps[] = emotionZonesData.zones
        .filter((zone) => !placedFigureIds.has(String(zone.id)))
        .map((zone) => ({
            id: String(zone.id),
            imgUrl: zone.imageUrl,
            label: `Personaje de ${zone.title.toLowerCase()}`,
            isFeatured: String(zone.id) === featuredFigureId,
        }));

    if (dragElements.length === 0) {
        return <CompletionState onOpen={onOpen} />;
    }

    return (
        <div className="flex flex-wrap items-center justify-center gap-2 py-6">
            {dragElements.map((imgDrag, index) => (
                <DraggableFigure
                    key={imgDrag.id}
                    imgDrag={imgDrag}
                    index={index}
                    setIsOpen={setIsOpen}
                    setIsSelectIdMobile={setIsSelectIdMobile}
                />
            ))}
        </div>
    );
};

export default DragItems;
