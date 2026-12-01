import { type EmotionIconType } from './emotionType';

export interface EmotionZoneItem {
    id: number;
    title: string;
    code: string;
    archiveLabel: string;
    statusText: string;
    emotionPhrase: string;
    hintText: string;
    imageUrl: string;
    iconType: EmotionIconType;
    cardClass: string;
    matchedImage?: string;
    isFeatured?: boolean;
}
