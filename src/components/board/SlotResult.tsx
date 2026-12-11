import type { SlotResultsProps } from '@/types/slotResultProps';

const SlotResult = ({ id, isFilled, emotion, imageUrl, code, placements }: SlotResultsProps) => {
    const resolvedIsFilled = Boolean(isFilled) || Boolean(id !== undefined && placements?.[String(id)]);

    return (
        <div
            className={`flex flex-col justify-between rounded-xl border-2 p-2 transition-all ${
                resolvedIsFilled
                    ? 'border-black bg-white shadow-[3px_3px_0px_#000000]'
                    : 'border-dashed border-black/55 bg-white/55'
            }`}
        >
            <div className="mb-1.5 flex items-center justify-between gap-1">
                <span className="truncate text-[10px] font-black uppercase tracking-wide text-black md:text-sm">
                    {emotion}
                </span>
                <span className="font-mono text-[10px] font-bold text-neutral-600 md:text-lg">{code}</span>
            </div>

            {resolvedIsFilled ? (
                <div className="relative flex h-50 w-full items-center justify-center overflow-hidden rounded-lg border-2 border-black bg-amber-100 md:h-100">
                    {imageUrl ? (
                        <img src={imageUrl} alt={`Figura de ${emotion}`} className="h-full w-full object-cover" />
                    ) : (
                        <span className="px-2 text-center text-[10px] font-black uppercase text-black md:text-sm">
                            [ Figura {code} ]
                        </span>
                    )}
                    <span className="absolute bottom-1 right-1 rounded border border-black bg-emerald-300 px-1.5 py-0.5 font-mono text-[9px] font-black uppercase text-black md:text-sm">
                        ✓ Listo
                    </span>
                </div>
            ) : (
                <div className="flex h-50 w-full flex-col items-center justify-center rounded-lg border border-dashed border-black/35 bg-neutral-100/80 text-center md:h-100">
                    <span className="font-mono text-base font-black text-neutral-400 md:text-5xl">?</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-neutral-500 md:text-sm">
                        Vacío
                    </span>
                </div>
            )}
        </div>
    );
};

export default SlotResult;
