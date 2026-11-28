import DropZonesGrid from './DropZonesGrid';

const Board = () => {
    return (
        <section className="w-[90%] mx-auto mt-16 text-center">
            <p className="mb-8">Deja caer aquí la figura que guarda esta emoción!!</p>
            <div className="border-2 border-dashed border-black/30 rounded p-6 flex items-center justify-center"></div>
            <DropZonesGrid />
        </section>
    );
};

export default Board;
