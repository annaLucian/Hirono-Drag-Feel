import type { SlotResultsProps } from '@/types/slotResultProps';

const SlotResult = ({ isFilled, emotion, imageUrl, code }: SlotResultsProps) => {
    return (
        <div
            className={`flex flex-col justify-between rounded-xl border-2 p-2 transition-all ${
                isFilled
                    ? 'border-black bg-white shadow-[3px_3px_0px_#000000]'
                    : 'border-dashed border-black/55 bg-white/55'
            }`}
        >
            <div className="mb-1.5 flex items-center justify-between gap-1">
                <span className="text-[10px] font-black uppercase tracking-wide text-black truncate">{emotion}</span>
                <span className="font-mono text-[10px] font-bold text-neutral-600">{code}</span>
            </div>

            {isFilled ? (
                <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-lg border-2 border-black bg-amber-100">
                    {imageUrl ? (
                        <img src={imageUrl} alt={`Figura de ${emotion}`} className="h-full w-full object-cover" />
                    ) : (
                        <span className="px-2 text-center text-[10px] font-black uppercase text-black">
                            [ Figura {code} ]
                        </span>
                    )}
                    <span className="absolute bottom-1 right-1 rounded border border-black bg-emerald-300 px-1.5 py-0.5 font-mono text-[9px] font-black uppercase text-black">
                        ✓ Listo
                    </span>
                </div>
            ) : (
                <div className="flex h-24 w-full flex-col items-center justify-center rounded-lg border border-dashed border-black/35 bg-neutral-100/80 text-center">
                    <span className="font-mono text-base font-black text-neutral-400">?</span>
                    <span className="text-[9px] font-bold uppercase tracking-wider text-neutral-500">Vacío</span>
                </div>
            )}
        </div>
    );
};

export default SlotResult;
