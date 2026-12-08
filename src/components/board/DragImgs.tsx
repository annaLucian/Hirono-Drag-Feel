import { dragPileStyles } from '@/utils/dragStyle';
import emotionZonesData from '@/data/emotionZones.json';
import type { DragItemsProps } from '@/types/dragItemsProps';
import type { ModalControlProps } from '@/types/modalControlProps';

const DragItems = ({ setIsOpen }: ModalControlProps) => {
    const dragItems: DragItemsProps[] = emotionZonesData.zones.map((zone) => ({
        id: String(zone.id),
        imgUrl: zone.imageUrl,
        label: `Personaje de ${zone.title.toLowerCase()}`,
        isFeatured: zone.isFeatured,
    }));

    return (
        <div className="flex flex-wrap items-center justify-center gap-2 py-6">
            {dragItems.map((imgDrag, index) => (
                <button
                    type="button"
                    key={imgDrag.id}
                    onClick={() => setIsOpen(true)}
                    className={`group relative cursor-grab active:cursor-grabbing rounded-xl transition-transform duration-150 hover:z-50 shadow-[5px_5px_0px_#000000,rgba(50,50,93,0.25)_0px_13px_27px_-5px,rgba(0,0,0,0.3)_0px_8px_16px_-8px] ${
                        imgDrag.isFeatured ? 'featured-card z-30 ring-2 ring-amber-300' : 'hover:scale-105'
                    } ${dragPileStyles[index % dragPileStyles.length]}`}
                >
                    {imgDrag.label && (
                        <span
                            className="
                                pointer-events-none absolute -top-3.5 left-1/2 -translate-x-1/2
                                whitespace-nowrap bg-amber-300 px-2 py-0.5 text-xs font-extrabold uppercase tracking-wide text-black
                                border-2 border-black shadow-[3px_3px_0px_#000000] -rotate-3
                                opacity-0 translate-y-1 scale-90
                                transition-all duration-150
                                group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100
                            "
                        >
                            {imgDrag.label}
                        </span>
                    )}

                    <img
                        src={imgDrag.imgUrl}
                        alt={imgDrag.label}
                        className="w-34 h-52 object-cover rounded-xl block md:w-40 md:h-62 lg:w-45 lg:h-68 xl:w-60 xl:h-90"
                    />
                </button>
            ))}
        </div>
    );
};

export default DragItems;
