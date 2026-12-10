import type { DragItemsProps } from '@/types/dragElementsProps';
import type { ModalControlProps } from '@/types/modalControlProps';

export interface DraggableFigureProps {
    imgDrag: DragItemsProps;
    index: number;
    setIsOpen: ModalControlProps['setIsOpen'];
}
