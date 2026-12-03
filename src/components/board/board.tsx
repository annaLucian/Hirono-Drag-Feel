import BoardItem from './BoardItem';
import DropZonesGridDesktop from './DropZonesGridDesktop';
import DragItems from './DragImgs';
import type { ModalControlProps } from '@/types/modalControlProps';
import imgNumberOne from '@/assets/icons/number-one.png';
import imgNumberTwo from '@/assets/icons/number-two.png';
import imgNumberThree from '@/assets/icons/number-three.png';
import MobileAlbumPreview from '@/components/board/MobileAlbumPreview';

const Board = ({ setIsOpen }: ModalControlProps) => {
    return (
        <>
            <BoardItem
                children={<DragItems setIsOpen={setIsOpen} />}
                imgElement={imgNumberOne}
                title="Cada Hirono es un estado de ánimo. ¿Cuál arrastraras primero?."
                isDrag={true}
            />
            <div className="hidden lg:block">
                <BoardItem
                    children={<DropZonesGridDesktop />}
                    imgElement={imgNumberTwo}
                    title="Arrastra aquí cada figura en cada emocion!!."
                    isDrag={false}
                />
            </div>
            <div className="lg:hidden">
                <BoardItem
                    children={<MobileAlbumPreview />}
                    imgElement={imgNumberThree}
                    title="Tu colección va creciendo: emociones desbloqueadas."
                />
            </div>
        </>
    );
};

export default Board;
