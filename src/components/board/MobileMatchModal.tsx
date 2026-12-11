import { useState } from 'react';
import { getAllItems } from '@/utils/getAllItems';
import type { ModalControlProps } from '@/types/modalControlProps';
import imgNumberTwo from '@/assets/icons/number-two.png';
import DropItem from './DropItem';

interface MobileMatchModalProps extends ModalControlProps {
    placements?: Record<string, string | null>;
    onConfirmMatch?: (figureId: string, zoneId: string) => boolean | void;
}

const MobileMatchModal = ({
    isOpen,
    setIsOpen,
    isSelectIdMobile,
    placements,
    onConfirmMatch,
}: MobileMatchModalProps) => {
    const [selectDrop, setSelectDrop] = useState<string | null>(null);
    const [wrongMessage, setWrongMessage] = useState<string | null>(null);

    if (!isOpen) return null;

    const allZones = getAllItems.getAllDrops();
    const allFigures = allZones;

    const selectedFigure = isSelectIdMobile
        ? allFigures.find((figure) => String(figure.id) === String(isSelectIdMobile))
        : undefined;

    const handleClose = () => {
        setWrongMessage(null);
        setSelectDrop(null);
        setIsOpen?.(false);
    };

    const handleChooseZone = (zoneId: string | number) => {
        if (!isSelectIdMobile) return;

        const normalizedZoneId = String(zoneId);
        setSelectDrop(normalizedZoneId);

        const matched = onConfirmMatch?.(String(isSelectIdMobile), normalizedZoneId);

        if (matched === false) {
            setWrongMessage('Esa emoción no corresponde a esta figura. ¡Prueba otra!');
            return;
        }

        setWrongMessage(null);
        setSelectDrop(null);
        setIsOpen?.(false);
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-[2px]">
            <div className="w-full max-w-md rounded-2xl border-2 border-black bg-[#f4f1ea] p-4 shadow-[6px_6px_0px_#000000]">
                <div className="flex items-start justify-between gap-3 border-b-2 border-black pb-3">
                    <div className="flex items-start gap-3">
                        <img
                            src={selectedFigure?.imageUrl ?? ''}
                            alt={selectedFigure?.title ?? 'Figura seleccionada'}
                            className="h-30 w-24 rounded-lg border-2 border-black bg-white object-cover shadow-[2px_2px_0px_#000000]"
                        />
                        <div className="mt-4">
                            <span className="mb-2 inline-block rounded border border-black bg-amber-300 px-1.5 py-0.5 text-xs font-black uppercase text-black">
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
                        onClick={handleClose}
                        type="button"
                        className="mt-4 h-8 w-8 rounded-lg border-2 border-black bg-white font-black text-black shadow-[2px_2px_0px_#000000] active:translate-x-0.5 active:translate-y-0.5"
                    >
                        ✕
                    </button>
                </div>

                {wrongMessage && (
                    <p className="mt-3 rounded-lg border-2 border-black bg-rose-200 px-3 py-1.5 text-center text-xs font-black text-black">
                        {wrongMessage}
                    </p>
                )}

                <div className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3">
                    {allZones.map((card) => {
                        const placedFigureId = placements?.[String(card.id)];
                        const isMatched = Boolean(placedFigureId);
                        const matchedFigure = placedFigureId
                            ? allFigures.find((fig) => String(fig.id) === String(placedFigureId))
                            : undefined;

                        const isSelectedNow = selectDrop === String(card.id);

                        return (
                            <div
                                key={card.id}
                                className={`w-[80%] shrink-0 snap-center rounded-xl border-2 border-black p-3.5 text-left shadow-[4px_4px_0px_#000000] transition-transform duration-150 ${
                                    isSelectedNow ? 'bg-amber-50' : 'bg-white'
                                }`}
                            >
                                <DropItem
                                    zoneCharapter={card}
                                    isMatched={isMatched}
                                    figureImageUrl={matchedFigure?.imageUrl}
                                    matchedLabel={matchedFigure?.title}
                                    disableDrop={true}
                                />
                                <button
                                    onClick={() => handleChooseZone(card.id)}
                                    type="button"
                                    disabled={isMatched}
                                    className="w-full rounded-lg border-2 border-black bg-amber-300 py-2 text-center text-xs font-black uppercase tracking-wide text-black shadow-[3px_3px_0px_#000000] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {isMatched ? 'Ya encajada' : 'Elegir'}
                                </button>
                            </div>
                        );
                    })}
                </div>

                <p className="mt-6 text-center font-mono text-xs font-bold uppercase text-neutral-600">
                    ← Desliza las tarjetas ({allZones.length} disponibles) →
                </p>
            </div>
        </div>
    );
};

export default MobileMatchModal;
