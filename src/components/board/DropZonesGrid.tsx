import type { EmotionZoneItem } from '@/types/emotionZoneitem';
import emotionZonesData from '@/data/emotionZones.json';
import DropItem from '@/components/board/dropItem';

import type { EmotionIconType } from '@/types/emotionType';

const EmotionDropZones = () => {
    const charapterZones: EmotionZoneItem[] = emotionZonesData.zones.map((zone) => ({
        ...zone,
        iconType: zone.iconType as EmotionIconType,
    }));

    return (
        <div className="md:grid md:grid-cols-2 md:w-[80%] gap-y-12 lg:grid-cols-3 xl:w-[95%] xl:grid-cols-4 2xl:w-[85%] 2xl:grid-cols-5">
            {charapterZones.map((chapter) => {
                const isMatched = Boolean(chapter.matchedImage);
                return (
                    <div
                        key={chapter.id}
                        className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-center justify-center gap-6 sm:gap-5 lg:gap-0"
                    >
                        <DropItem chapter={chapter} isMatched={isMatched} />
                    </div>
                );
            })}
        </div>
    );
};

export default EmotionDropZones;
