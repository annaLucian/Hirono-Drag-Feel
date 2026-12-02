import type { EmotionIconType } from '@/types/emotionType';
import emotionZonesData from '@/data/emotionZones.json';

export const getAllItems = {
    getAllDrops: () => {
        return emotionZonesData.zones.map((zone) => ({
            ...zone,
            iconType: zone.iconType as EmotionIconType,
        }));
    },
};
