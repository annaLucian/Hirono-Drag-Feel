import { type EmotionIconType } from './emotionType';

export interface EmotionZoneItem {
    archiveLabel: string;
    cardClass?: string;
    code: string;
    emotionPhrase: string;
    hintText: string;
    iconType: EmotionIconType;
    id: number;
    imageUrl: string;
    isFeatured?: boolean;
    matchedImage?: boolean;
    statusText: string;
    title: string;
    isFilled: boolean;
}
