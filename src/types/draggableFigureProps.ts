import type { Dispatch, SetStateAction } from 'react';
import type { DragElementsProps } from '@/types/dragElementsProps';
import type { ModalControlProps } from '@/types/modalControlProps';

export interface DraggableFigureProps {
    imgDrag: DragElementsProps;
    index: number;
    setIsOpen?: ModalControlProps['setIsOpen'];
    setIsSelectIdMobile?: Dispatch<SetStateAction<string | null>>;
}
