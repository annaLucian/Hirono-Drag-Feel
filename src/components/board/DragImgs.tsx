import { dragPileStyles } from '@/utils/dragStyle';
import emotionZonesData from '@/data/emotionZones.json';

const DragItems = () => {
    const dragItems = emotionZonesData.zones.map((zone) => ({
        id: String(zone.id),
        imgUrl: zone.imageUrl,
        label: `Personaje de ${zone.title.toLowerCase()}`,
    }));

    return (
        <div className="flex flex-wrap items-center justify-center gap-2 py-6">
            {dragItems.map((imgDrag, index) => (
                <div
                    key={imgDrag.id}
                    className={`cursor-grab active:cursor-grabbing rounded-xl shadow-[5px_5px_0px_#000000] transition-transform duration-150 hover:z-50 hover:scale-105 ${
                        dragPileStyles[index % dragPileStyles.length]
                    }`}
                >
                    <img src={imgDrag.imgUrl} alt={imgDrag.label} className="w-26 h-40 object-cover block" />
                </div>
            ))}
        </div>
    );
};

export default DragItems;
