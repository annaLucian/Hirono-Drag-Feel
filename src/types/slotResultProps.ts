import type { PlacementsMap } from '@/types/emotionBoardProps';

export interface SlotResultsProps {
    id: number;
    code: string;
    emotion: string;
    isFilled: boolean;
    imageUrl?: string;
    placements?: PlacementsMap;
}
