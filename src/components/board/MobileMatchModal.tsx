import { getAllItems } from '@/utils/getAllItems';
import type { ModalControlProps } from '@/types/modalControlProps';
import imgNumberTwo from '@/assets/icons/number-two.png';
import DropItem from './DropItem';

const MobileMatchModal = ({ isOpen, setIsOpen }: ModalControlProps) => {
    const allZones = getAllItems.getAllDrops();
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center sm:items-center justify-center bg-black/65 p-3 backdrop-blur-[2px]">
            <div className="w-full max-w-md rounded-2xl border-2 border-black bg-[#f4f1ea] p-4 shadow-[6px_6px_0px_#000000]">
                <div className="flex items-center justify-between gap-3 border-b-2 border-black pb-3">
                    <div className="flex items-center gap-3">
                        <img
                            src=""
                            alt="Figura seleccionada"
                            className="h-16 w-12 rounded-lg border-2 border-black bg-white object-cover shadow-[2px_2px_0px_#000000]"
                        />
                        <div>
                            <span className="inline-block rounded border border-black bg-amber-300 px-1.5 py-0.5 text-xs font-black uppercase text-black mb-2">
                                Figura seleccionada
                            </span>
                            <div className="flex items-center gap-0.5">
                                <img src={imgNumberTwo} alt="" className="w-10" />
                                <p className="mt-1 text-[13px] font-bold text-neutral-800">
                                    Desliza y elige su emoción
                                </p>
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={() => setIsOpen(false)}
                        type="button"
                        className="h-8 w-8 rounded-lg border-2 border-black bg-white font-black text-black shadow-[2px_2px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5"
                    >
                        ✕
                    </button>
                </div>

                <div className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3">
                    {allZones.map((card) => {
                        const isMatched = Boolean(card.matchedImage);
                        return (
                            <button
                                key={card.id}
                                type="button"
                                className="w-[80%] shrink-0 snap-center rounded-xl border-2 border-black bg-white p-3.5 text-left shadow-[4px_4px_0px_#000000] transition-transform duration-150 hover:bg-amber-50/60 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#000000]"
                            >
                                <DropItem zoneCharapter={card} isMatched={isMatched} />
                                <div className="w-full rounded-lg border-2 border-black bg-amber-300 py-2 text-center text-xs font-black uppercase tracking-wide text-black shadow-[3px_3px_0px_#000000]">
                                    Elegir
                                </div>
                            </button>
                        );
                    })}
                </div>

                <p className="text-center font-mono text-xs font-bold uppercase text-neutral-600 mt-6">
                    ← Desliza las tarjetas ({allZones.length} disponibles) →
                </p>
            </div>
        </div>
    );
};

export default MobileMatchModal;
