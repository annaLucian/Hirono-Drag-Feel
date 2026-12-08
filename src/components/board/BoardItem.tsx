import type { BoardItemProps } from '@/types/boardItemprops';

const BoardItem = ({ children, imgElement, title, isDrag }: BoardItemProps) => {
    const styleBoard = isDrag ? { border: '2px dashed #8c8787', borderRadius: '4px' } : { border: 'none' };
    return (
        <section className="w-[90%] mx-auto mt-24 md:mt-33">
            <div className="flex items-center mb-8 gap-4 md:mb-14">
                <img src={imgElement} alt="" className="w-16 lg:w-22" />
                <p className="font-bold text-[.95rem] md:text-lg lg:text-xl">{title}</p>
            </div>
            <div style={styleBoard} className="py-6 flex items-center justify-center ">
                {children}
            </div>
        </section>
    );
};

export default BoardItem;
