import type { BoardItemProps } from '@/types/boardItemprops';

const BoardItem = ({ children, imgElement, title, isDrag }: BoardItemProps) => {
    const styleBoard = isDrag ? { border: '2px dashed #8c8787', borderRadius: '4px' } : { border: 'none' };
    return (
        <section className="w-[90%] mx-auto mt-16">
            <div className="flex items-center mb-8 gap-4">
                <img src={imgElement} alt="" className="w-16" />
                <p className="font-bold text-[.95rem]">{title}</p>
            </div>
            <div style={styleBoard} className="p-6 flex items-center justify-center">
                {children}
            </div>
        </section>
    );
};

export default BoardItem;
