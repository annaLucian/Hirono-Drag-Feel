import avatarModal from '@/assets/modal/img-modal.png';
import type { CompletionModalProps } from '@/types/completionModalProps';
import Button from '@/components/Button';

const CompletionModal = ({ isOpen, totalCount, onClose, onReset }: CompletionModalProps) => {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="completion-modal-title"
        >
            <div className="w-full max-w-[52%]  bg-[url('/src/assets/modal/bg-modal.png')] bg-no-repeat bg-contain p-6 text-center ">
                <div className="flex flex-row-reverse items-center justify-between">
                    <div className="w-[50%] mx-auto pr-8">
                        <span className="inline-block rounded-md border-2 border-black bg-amber-200 px-2.5 py-0.5 text-xs font-black uppercase tracking-wider text-black">
                            ¡Colección completa!
                        </span>

                        <h2
                            id="completion-modal-title"
                            className="mt-3 text-2xl font-black uppercase tracking-tight text-black"
                        >
                            Has encajado las {totalCount} figuras
                        </h2>

                        <p className="mt-2 text-sm font-medium text-neutral-800">
                            Cada Hirono está en su emoción correspondiente. ¿Quieres volver a jugar o revisar el
                            tablero?
                        </p>

                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <Button
                                onClick={onClose}
                                className="cursor-pointer rounded-lg border-2 border-black bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-black shadow-[3px_3px_0px_#000000] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                            >
                                Ver tablero
                            </Button>

                            <Button
                                onClick={() => {
                                    onReset();
                                    onClose();
                                }}
                                className="cursor-pointer rounded-lg border-2 border-black bg-neutral-950 px-4 py-2 text-xs font-black uppercase tracking-wider text-amber-300 shadow-[3px_3px_0px_#000000] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                            >
                                Reiniciar juego
                            </Button>
                        </div>
                    </div>
                    <img src={avatarModal} alt="" className="w-[16rem]" />
                </div>
            </div>
        </div>
    );
};

export default CompletionModal;
