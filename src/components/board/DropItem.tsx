import { useDroppable } from '@dnd-kit/core';
import bgCard from '@/assets/avatar/bg-card.jpg';
import EmotionIcon from './EmotionIcon';
import type { DropItemProps } from '@/types/dropItemProps';

interface ExtendedDropItemProps extends DropItemProps {
    disableDrop?: boolean;
}

const DropItem = ({
    zoneCharapter,
    isMatched,
    figureImageUrl,
    matchedLabel,
    disableDrop = false,
}: ExtendedDropItemProps) => {
    const { setNodeRef, isOver } = useDroppable({
        id: `zone-${zoneCharapter.id}`,
        disabled: disableDrop,
        data: {
            zoneId: String(zoneCharapter.id),
            code: zoneCharapter.code,
        },
    });

    const showMatchedImage = Boolean(isMatched && figureImageUrl);

    return (
        <article
            style={{ backgroundImage: `url(${bgCard})` }}
            className={`w-full max-w-80 mb-10 lg:w-60 shrink-0 bg-cover bg-center border-2 border-black rounded-xl shadow-[5px_5px_0px_#000000,0px_8px_24px_rgba(17,17,26,0.1),0px_16px_56px_rgba(17,17,26,0.1),0px_24px_80px_rgba(17,17,26,0.1)] p-3.5 flex flex-col gap-3 transition-all duration-150 xl:w-72 2xl:w-75 ${zoneCharapter.cardClass}`}
        >
            <div className="flex items-center justify-between gap-2 bg-white/90 border-2 border-black rounded-lg px-2.5 py-1.5 shadow-[2px_2px_0px_#000000]">
                <h3 className="text-xs font-black uppercase tracking-[0.08em] text-black">{zoneCharapter.title}</h3>
                <span className="text-[11px] font-mono font-bold text-neutral-700">{zoneCharapter.code}</span>
            </div>

            <div
                ref={setNodeRef}
                className={`aspect-3/4 w-full border-2 border-dashed rounded-lg flex flex-col items-center justify-between text-center gap-2 overflow-hidden transition-all duration-150 ${
                    !disableDrop && isOver
                        ? 'border-black bg-amber-100/80 scale-[1.02] ring-2 ring-black p-3'
                        : showMatchedImage
                          ? 'border-black bg-amber-100/90 p-0'
                          : 'border-black/55 bg-white/45 p-3'
                }`}
            >
                {showMatchedImage ? (
                    <img
                        src={figureImageUrl}
                        alt={matchedLabel ?? `Figura de ${zoneCharapter.title}`}
                        draggable={false}
                        className="h-full w-full object-cover pointer-events-none select-none"
                    />
                ) : (
                    <>
                        <p className="text-[11px] font-black uppercase tracking-wide text-black leading-snug">
                            {zoneCharapter.emotionPhrase}
                        </p>

                        <div className="my-auto py-0.5 pointer-events-none">
                            <EmotionIcon type={zoneCharapter.iconType} />
                        </div>

                        <p className="text-[11px] font-semibold text-neutral-800 leading-snug bg-white/85 border border-black/25 rounded-md px-2.5 py-2 w-full 2xl:text-sm">
                            {zoneCharapter.hintText}
                        </p>
                    </>
                )}
            </div>

            <div className="w-full py-1.5 px-2.5 bg-neutral-950 text-white border-2 border-black rounded-lg flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-[0.08em]">
                <span>
                    {zoneCharapter.archiveLabel} · {zoneCharapter.code}
                </span>
                {isMatched ? '✓ LISTO' : zoneCharapter.statusText}
            </div>
        </article>
    );
};

export default DropItem;
