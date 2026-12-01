import { type EmotionIconType } from './emotionType';

export interface EmotionZoneItem {
    id: number;
    title: string;
    code: string;
    archiveLabel: string;
    statusText: string;
    emotionPhrase: string;
    hintText: string;
    matchedImage: string;
    isMatched?: boolean;
    iconType: EmotionIconType;
    cardClass: string;
}
