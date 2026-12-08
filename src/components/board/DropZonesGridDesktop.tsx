import type { EmotionZoneItem } from '@/types/emotionZoneitem';
import { getAllItems } from '@/utils/getAllItems';
import DropItem from '@/components/board/DropItem';

const DropZonesGridDesktop = () => {
    const charapterZones: EmotionZoneItem[] = getAllItems.getAllDrops();

    return (
        <div className="md:grid md:grid-cols-2 md:w-[80%] gap-y-12 lg:grid-cols-4 xl:w-[95%] xl:grid-cols-4 2xl:w-[85%] 2xl:grid-cols-5">
            {charapterZones.map((chapter) => {
                const isMatched = Boolean(chapter.matchedImage);
                return (
                    <div
                        key={chapter.id}
                        className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-center justify-center gap-6 sm:gap-5 lg:gap-0"
                    >
                        <DropItem zoneCharapter={chapter} isMatched={isMatched} />
                    </div>
                );
            })}
        </div>
    );
};

export default DropZonesGridDesktop;
