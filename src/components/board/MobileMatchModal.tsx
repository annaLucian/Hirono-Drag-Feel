const staticCards = [
    {
        id: 1,
        title: 'Rabia',
        code: 'H-01',
        emotionPhrase: 'La furia que nace bajo el disfraz',
        hintText: 'Fíjate en la figura con traje morado con dientes y gesto retador.',
    },
    {
        id: 2,
        title: 'Melancolía',
        code: 'H-02',
        emotionPhrase: 'Cuando el frío te deja quieto',
        hintText: 'Busca el personaje sentado con orejas largas caídas y bufanda roja.',
    },
    {
        id: 3,
        title: 'Calma',
        code: 'H-03',
        emotionPhrase: 'Un respiro suave en medio del ruido',
        hintText: 'Observa la figura con traje de osito y manos levantadas.',
    },
];

const MobileMatchModal = ({ isOpen, setIsOpen }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-start sm:items-center justify-center bg-black/65 p-3 backdrop-blur-[2px] pt-250">
            <div className="w-full max-w-md rounded-2xl border-2 border-black bg-[#f4f1ea] p-4 shadow-[6px_6px_0px_#000000]">
                <div className="flex items-center justify-between gap-3 border-b-2 border-black pb-3">
                    <div className="flex items-center gap-3">
                        <img
                            src=""
                            alt="Figura seleccionada"
                            className="h-16 w-12 rounded-lg border-2 border-black bg-white object-cover shadow-[2px_2px_0px_#000000]"
                        />
                        <div>
                            <span className="inline-block rounded border border-black bg-amber-300 px-1.5 py-0.5 text-[10px] font-black uppercase text-black">
                                Figura seleccionada
                            </span>
                            <p className="mt-1 text-xs font-bold text-neutral-800">Desliza y elige su emoción</p>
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
                    {staticCards.map((card) => (
                        <button
                            key={card.id}
                            type="button"
                            className="w-[82%] shrink-0 snap-center rounded-xl border-2 border-black bg-white p-3.5 text-left shadow-[4px_4px_0px_#000000] transition-transform duration-150 hover:bg-amber-50/60 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[2px_2px_0px_#000000]"
                        >
                            <div className="flex items-center justify-between border-b border-black/20 pb-1.5">
                                <h4 className="text-xs font-black uppercase tracking-wider text-black">{card.title}</h4>
                                <span className="font-mono text-[11px] font-bold text-neutral-600">{card.code}</span>
                            </div>

                            <div className="my-3 flex flex-col items-center gap-2 text-center">
                                <p className="text-[11px] font-black uppercase text-black">{card.emotionPhrase}</p>

                                <div className="flex h-12 w-12 items-center justify-center rounded-lg border-2 border-dashed border-black/40 bg-amber-100/60 text-[10px] font-black uppercase text-neutral-700">
                                    Icono
                                </div>

                                <p className="w-full rounded-md border border-black/20 bg-neutral-100 px-2.5 py-2 text-[11px] font-semibold text-neutral-800">
                                    {card.hintText}
                                </p>
                            </div>

                            <div className="w-full rounded-lg border-2 border-black bg-amber-300 py-2 text-center text-xs font-black uppercase tracking-wide text-black shadow-[3px_3px_0px_#000000]">
                                Elegir
                            </div>
                        </button>
                    ))}
                </div>

                <p className="text-center font-mono text-[10px] font-bold uppercase text-neutral-600">
                    ← Desliza las tarjetas ({staticCards.length} disponibles) →
                </p>
            </div>
        </div>
    );
};

export default MobileMatchModal;
