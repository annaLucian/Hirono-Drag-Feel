import BoardItem from './BoardItem';
import DropZonesGrid from './DropZonesGrid';
import DragItems from './DragImgs';
import imgNumberOne from '@/assets/icons/number-one.png';
import imgNumberTwo from '@/assets/icons/number-two.png';

const Board = () => {
    return (
        <>
            <BoardItem
                children={<DragItems />}
                imgElement={imgNumberOne}
                title="Cada Hirono es un estado de ánimo. ¿Cuál arrastraras primero?."
                isDrag={true}
            />
            <BoardItem
                children={<DropZonesGrid />}
                imgElement={imgNumberTwo}
                title="Arrastra aquí cada figura en cada emocion!!."
                isDrag={false}
            />
        </>
    );
};

export default Board;
