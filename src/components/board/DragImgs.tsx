import { dragPileStyles } from '@/utils/dragStyle';
import emotionZonesData from '@/data/emotionZones.json';

const DragItems = () => {
    const dragItems = emotionZonesData.zones.map((zone) => ({
        id: String(zone.id),
        imgUrl: zone.imageUrl,
        label: `Personaje de ${zone.title.toLowerCase()}`,
    }));

    return (
        <div className="flex flex-wrap items-center justify-center gap-2">
            {dragItems.map((imgDrag, index) => (
                <div
                    key={imgDrag.id}
                    className={`cursor-grab active:cursor-grabbing bg-white p-2 border-2 border-black shadow-[5px_5px_0px_#000000] transition-transform duration-150 hover:z-50 hover:scale-105 ${
                        dragPileStyles[index % dragPileStyles.length]
                    }`}
                >
                    <img src={imgDrag.imgUrl} alt={imgDrag.label} className="w-24 h-24 object-cover block" />
                </div>
            ))}
        </div>
    );
};

export default DragItems;
