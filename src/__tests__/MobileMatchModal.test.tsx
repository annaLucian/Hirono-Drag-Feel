import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import MobileMatchModal from '@/components/board/MobileMatchModal';

const createProps = (overrides = {}) => ({
    isOpen: true,
    setIsOpen: vi.fn(),
    isSelectIdMobile: '1',
    placements: {} as Record<string, string | null>,
    onConfirmMatch: vi.fn(() => true),
    ...overrides,
});

describe('MobileMatchModal', () => {
    it('does not render when isOpen is false', () => {
        const props = createProps({ isOpen: false });
        const { container } = render(<MobileMatchModal {...props} />);

        expect(container).toBeEmptyDOMElement();
    });

    it('renders the selected figure image and emotion cards when open', () => {
        const props = createProps({ isSelectIdMobile: '1' });
        render(<MobileMatchModal {...props} />);

        expect(screen.getByAltText('RABIA')).toBeInTheDocument();
        expect(screen.getAllByRole('button', { name: 'Elegir' })).toHaveLength(10);
    });

    it('calls setIsOpen(false) when clicking the close button', async () => {
        const user = userEvent.setup();
        const props = createProps();
        render(<MobileMatchModal {...props} />);

        await user.click(screen.getByRole('button', { name: '✕' }));

        expect(props.setIsOpen).toHaveBeenCalledWith(false);
    });

    it('shows error message and keeps modal open when onConfirmMatch returns false', async () => {
        const user = userEvent.setup();
        const onConfirmMatch = vi.fn(() => false);
        const setIsOpen = vi.fn();
        const props = createProps({ isSelectIdMobile: '1', onConfirmMatch, setIsOpen });

        render(<MobileMatchModal {...props} />);

        const chooseButtons = screen.getAllByRole('button', { name: 'Elegir' });
        await user.click(chooseButtons[1]);

        expect(onConfirmMatch).toHaveBeenCalledWith('1', '2');
        expect(screen.getByText('Esa emoción no corresponde a esta figura. ¡Prueba otra!')).toBeInTheDocument();
        expect(setIsOpen).not.toHaveBeenCalled();
    });

    it('confirms match and closes modal when onConfirmMatch returns true', async () => {
        const user = userEvent.setup();
        const onConfirmMatch = vi.fn(() => true);
        const setIsOpen = vi.fn();
        const props = createProps({ isSelectIdMobile: '1', onConfirmMatch, setIsOpen });

        render(<MobileMatchModal {...props} />);

        const chooseButtons = screen.getAllByRole('button', { name: 'Elegir' });
        await user.click(chooseButtons[0]); // Primera zona ('1')

        expect(onConfirmMatch).toHaveBeenCalledWith('1', '1');
        expect(setIsOpen).toHaveBeenCalledWith(false);
    });

    it('disables the button and shows "Ya encajada" for already placed zones', () => {
        const props = createProps({
            isSelectIdMobile: '2',
            placements: { '1': '1' }, // Zona '1' ya encajada
        });

        render(<MobileMatchModal {...props} />);

        const matchedButton = screen.getByRole('button', { name: 'Ya encajada' });
        expect(matchedButton).toBeDisabled();
        expect(screen.getAllByRole('button', { name: 'Elegir' })).toHaveLength(9);
    });
});
