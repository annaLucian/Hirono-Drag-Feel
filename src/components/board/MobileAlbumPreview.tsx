interface StaticSlot {
    id: number;
    code: string;
    emotion: string;
    isFilled: boolean;
    imageUrl?: string;
}

const staticSlots: StaticSlot[] = [
    { id: 1, code: '#01', emotion: 'Rabia', isFilled: true },
    { id: 2, code: '#02', emotion: 'Melancolía', isFilled: false },
    { id: 3, code: '#03', emotion: 'Calma', isFilled: false },
    { id: 4, code: '#04', emotion: 'Euforia', isFilled: true },
    { id: 5, code: '#05', emotion: 'Miedo', isFilled: false },
    { id: 6, code: '#06', emotion: 'Ternura', isFilled: false },
    { id: 7, code: '#07', emotion: 'Soledad', isFilled: false },
    { id: 8, code: '#08', emotion: 'Asombro', isFilled: false },
    { id: 9, code: '#09', emotion: 'Nostalgia', isFilled: false },
    { id: 10, code: '#10', emotion: 'Duda', isFilled: false },
];

const MobileAlbumPreview = () => {
    const filledCount = staticSlots.filter((slot) => slot.isFilled).length;

    return (
        <section
            aria-label="Progreso del álbum en móvil"
            className="mx-auto w-full max-w-md rounded-2xl border-2 border-black bg-[#f4f1ea] p-3.5 shadow-[5px_5px_0px_#000000]"
        >
            {/* Cabecera del álbum */}
            <div className="mb-3 flex items-center justify-between border-b-2 border-black pb-2">
                <div>
                    <span className="inline-block rounded border border-black bg-amber-300 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-black">
                        Álbum de emociones
                    </span>
                    <p className="mt-1 text-xs font-extrabold text-black">Mira cómo se rellena cada casilla</p>
                </div>

                <span className="rounded-lg border-2 border-black bg-neutral-950 px-2.5 py-1 font-mono text-xs font-black text-amber-300 shadow-[2px_2px_0px_#000000]">
                    {filledCount}/{staticSlots.length}
                </span>
            </div>

            {/* Cuadrícula compacta de 2 columnas (5 filas = 10 huecos) */}
            <div className="grid grid-cols-2 gap-2.5">
                {staticSlots.map((slot) => (
                    <div
                        key={slot.id}
                        className={`flex flex-col justify-between rounded-xl border-2 p-2 transition-all ${
                            slot.isFilled
                                ? 'border-black bg-white shadow-[3px_3px_0px_#000000]'
                                : 'border-dashed border-black/55 bg-white/55'
                        }`}
                    >
                        {/* Código y emoción */}
                        <div className="mb-1.5 flex items-center justify-between gap-1">
                            <span className="text-[10px] font-black uppercase tracking-wide text-black truncate">
                                {slot.emotion}
                            </span>
                            <span className="font-mono text-[10px] font-bold text-neutral-600">{slot.code}</span>
                        </div>

                        {/* Hueco de figura: rellena vs vacío */}
                        {slot.isFilled ? (
                            <div className="relative flex h-24 w-full items-center justify-center overflow-hidden rounded-lg border-2 border-black bg-amber-100">
                                {slot.imageUrl ? (
                                    <img
                                        src={slot.imageUrl}
                                        alt={`Figura de ${slot.emotion}`}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <span className="px-2 text-center text-[10px] font-black uppercase text-black">
                                        [ Figura {slot.code} ]
                                    </span>
                                )}
                                <span className="absolute bottom-1 right-1 rounded border border-black bg-emerald-300 px-1.5 py-0.5 font-mono text-[9px] font-black uppercase text-black">
                                    ✓ Listo
                                </span>
                            </div>
                        ) : (
                            <div className="flex h-24 w-full flex-col items-center justify-center rounded-lg border border-dashed border-black/35 bg-neutral-100/80 text-center">
                                <span className="font-mono text-base font-black text-neutral-400">?</span>
                                <span className="text-[9px] font-bold uppercase tracking-wider text-neutral-500">
                                    Vacío
                                </span>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default MobileAlbumPreview;
