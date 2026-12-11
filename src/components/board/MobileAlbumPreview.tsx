import SlotResult from '@/components/board/SlotResult';
import getAllData from '@/data/emotionZones.json';
import type { PlacementsMap } from '@/types/emotionBoardProps';
import type { SlotResultsProps } from '@/types/slotResultProps';

interface MobileAlbumPreviewProps {
    placements?: PlacementsMap;
}

const MobileAlbumPreview = ({ placements }: MobileAlbumPreviewProps) => {
    const allSlots: SlotResultsProps[] = getAllData.zones.map((zone) => {
        const placedFigureId = placements?.[String(zone.id)];
        const isFilled = Boolean(placedFigureId) || Boolean(zone.isFilled);

        return {
            id: zone.id,
            code: zone.code,
            emotion: zone.title,
            isFilled,
            imageUrl: zone.imageUrl,
        };
    });

    const filledCount = allSlots.filter((slot) => slot.isFilled).length;

    return (
        <section
            aria-label="Progreso del álbum en móvil"
            className="mx-auto w-full max-w-md rounded-2xl border-2 border-black bg-[#f4f1ea] p-3.5 shadow-[5px_5px_0px_#000000] md:max-w-xl"
        >
            <div className="mb-3 flex items-center justify-between border-b-2 border-black pb-2 md:py-4">
                <div>
                    <span className="inline-block rounded border border-black bg-amber-300 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-black md:text-lg">
                        Álbum de emociones
                    </span>
                    <p className="mt-1 text-xs font-extrabold text-black md:text-lg">
                        Mira cómo se rellena cada casilla
                    </p>
                </div>

                <span className="rounded-lg border-2 border-black bg-neutral-950 px-2.5 py-1 font-mono text-xs font-black text-amber-300 shadow-[2px_2px_0px_#000000] md:text-[16px]">
                    {filledCount}/{allSlots.length}
                </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
                {allSlots.map((slot) => (
                    <SlotResult
                        key={slot.id}
                        id={slot.id}
                        code={slot.code}
                        emotion={slot.emotion}
                        isFilled={slot.isFilled}
                        imageUrl={slot.imageUrl}
                        placements={placements}
                    />
                ))}
            </div>
        </section>
    );
};

export default MobileAlbumPreview;
