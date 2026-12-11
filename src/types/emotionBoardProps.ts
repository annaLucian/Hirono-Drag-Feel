import type { Dispatch, SetStateAction } from 'react';
import type { ModalControlProps } from '@/types/modalControlProps';

export type PlacementsMap = Record<string, string | null>;

export interface EmotionBoardProps {
    isOpen?: ModalControlProps['isOpen'];
    setIsOpen?: ModalControlProps['setIsOpen'];
    figureIdsOrder?: string[];
    featuredFigureId?: string | null;
    setFeaturedFigureId?: Dispatch<SetStateAction<string | null>>;
    isSelectIdMobile?: string | null;
    setIsSelectIdMobile?: Dispatch<SetStateAction<string | null>>;
    placements?: PlacementsMap;
    setPlacements?: Dispatch<SetStateAction<PlacementsMap>>;
    onApplyMatch?: (figureId: string, zoneId: string) => boolean;
}
