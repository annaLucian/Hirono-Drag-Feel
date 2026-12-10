export interface CompletionModalProps {
    isOpen: boolean;
    totalCount: number;
    onClose: () => void;
    onReset: () => void;
}
