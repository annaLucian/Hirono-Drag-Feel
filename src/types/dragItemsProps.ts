import type { Dispatch, SetStateAction } from 'react';
import type { ModalControlProps } from '@/types/modalControlProps';
import type { DropZonesGridDesktopProps } from '@/types/dropZonesGridDesktopProps';

export interface DragItemsProps {
    setIsOpen?: ModalControlProps['setIsOpen'];
    placements?: DropZonesGridDesktopProps['placements'];
    onOpen?: () => void;
    featuredFigureId?: string | null;
    setIsSelectIdMobile?: Dispatch<SetStateAction<string | null>>;
}
