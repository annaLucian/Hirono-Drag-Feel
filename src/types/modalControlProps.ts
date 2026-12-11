import type { Dispatch, SetStateAction } from 'react';

export interface ModalControlProps {
    isOpen?: boolean;
    setIsOpen?: Dispatch<SetStateAction<boolean>>;
    isSelectIdMobile?: string | null;
}
