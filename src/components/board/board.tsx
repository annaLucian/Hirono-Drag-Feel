//import { useState } from 'react';
import BoardItem from './BoardItem';
//import DropZonesGridDesktop from './DropZonesGridDesktop';
import DragItems from './DragImgs';
import imgNumberOne from '@/assets/icons/number-one.png';
//import imgNumberTwo from '@/assets/icons/number-two.png';
//import MobileMatchModal from './MobileMatchModal';

const Board = ({ setIsOpen }) => {
    // const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <BoardItem
                children={<DragItems setIsOpen={setIsOpen} />}
                imgElement={imgNumberOne}
                title="Cada Hirono es un estado de ánimo. ¿Cuál arrastraras primero?."
                isDrag={true}
            />
            {/* <BoardItem
                children={<DropZonesGridDesktop />}
                imgElement={imgNumberTwo}
                title="Arrastra aquí cada figura en cada emocion!!."
                isDrag={false}
            /> */}
            {/* <MobileMatchModal isOpen={isOpen} setIsOpen={setIsOpen} /> */}
        </>
    );
};

export default Board;
