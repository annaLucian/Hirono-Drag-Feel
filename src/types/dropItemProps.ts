import type { EmotionZoneItem } from './emotionZoneitem';

export interface DropItemProps {
    zoneCharapter: EmotionZoneItem;
    isMatched: boolean;
    figureImageUrl?: string;
    matchedLabel?: string;
}
