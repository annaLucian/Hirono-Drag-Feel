import { type EmotionZoneItem } from './emotionZoneitem';

export interface EmotionDropZonesProps {
    zones?: EmotionZoneItem[];
    onDropImage?: (zoneId: number) => void;
}
