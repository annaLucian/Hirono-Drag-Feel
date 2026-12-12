import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, type Mock, vi } from 'vitest';
import DraggableFigure from '@/components/board/DraggableFigure';
import { useIsMobile } from '@/hooks/useIsMobile';
import type { DraggableFigureProps } from '@/types/draggableFigureProps';

type UseDraggableReturn = {
    attributes: Record<string, unknown>;
    listeners: Record<string, unknown> | undefined;
    setNodeRef: (node: HTMLElement | null) => void;
    transform: { x: number; y: number; scaleX: number; scaleY: number } | null;
    isDragging: boolean;
};

const mockUseDraggable: Mock<(options: unknown) => UseDraggableReturn> = vi.fn(() => ({
    attributes: { 'aria-roledescription': 'draggable' },
    listeners: { onPointerDown: vi.fn() },
    setNodeRef: vi.fn(),
    transform: null,
    isDragging: false,
}));

vi.mock('@dnd-kit/core', () => ({
    useDraggable: (options: unknown) => mockUseDraggable(options),
}));

vi.mock('@/hooks/useIsMobile', () => ({
    useIsMobile: vi.fn(() => false),
}));

vi.mock('@/utils/dragStyle', () => ({
    dragPileStyles: ['rotate-1', '-rotate-2'],
}));

const mockFigure = {
    id: '1',
    label: 'RABIA',
    imgUrl: '/img/rabia.png',
    isFeatured: false,
} satisfies DraggableFigureProps['imgDrag'];

const createProps = (overrides: Partial<DraggableFigureProps> = {}): DraggableFigureProps => ({
    imgDrag: mockFigure,
    index: 0,
    setIsOpen: vi.fn(),
    setIsSelectIdMobile: vi.fn(),
    ...overrides,
});

describe('DraggableFigure', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(useIsMobile).mockReturnValue(false);
        mockUseDraggable.mockReturnValue({
            attributes: { 'aria-roledescription': 'draggable' },
            listeners: { onPointerDown: vi.fn() },
            setNodeRef: vi.fn(),
            transform: null,
            isDragging: false,
        });
    });

    it('renders the figure image and label', () => {
        render(<DraggableFigure {...createProps()} />);

        const img = screen.getByRole('img', { name: 'RABIA' });
        expect(img).toHaveAttribute('src', '/img/rabia.png');
        expect(screen.getByText('RABIA')).toBeInTheDocument();
    });

    it('opens modal and selects figure id on click when on mobile', async () => {
        const user = userEvent.setup();
        vi.mocked(useIsMobile).mockReturnValue(true);

        const setIsOpen = vi.fn();
        const setIsSelectIdMobile = vi.fn();

        render(
            <DraggableFigure
                {...createProps({
                    setIsOpen,
                    setIsSelectIdMobile,
                })}
            />
        );

        await user.click(screen.getByRole('button'));

        expect(setIsOpen).toHaveBeenCalledWith(true);
        expect(setIsSelectIdMobile).toHaveBeenCalledWith('1');
        expect(mockUseDraggable).toHaveBeenCalledWith(
            expect.objectContaining({
                id: 'figure-1',
                data: expect.objectContaining({
                    figureId: '1',
                    disabled: true,
                }),
            })
        );
    });

    it('does not open modal on click when on desktop and applies transform style when dragging', async () => {
        const user = userEvent.setup();
        vi.mocked(useIsMobile).mockReturnValue(false);
        mockUseDraggable.mockReturnValue({
            attributes: { 'aria-roledescription': 'draggable' },
            listeners: { onPointerDown: vi.fn() },
            setNodeRef: vi.fn(),
            transform: { x: 40, y: 20, scaleX: 1, scaleY: 1 },
            isDragging: true,
        });

        const setIsOpen = vi.fn();
        const setIsSelectIdMobile = vi.fn();

        render(
            <DraggableFigure
                {...createProps({
                    setIsOpen,
                    setIsSelectIdMobile,
                })}
            />
        );

        const button = screen.getByRole('button');
        await user.click(button);

        expect(setIsOpen).not.toHaveBeenCalled();
        expect(setIsSelectIdMobile).not.toHaveBeenCalled();
        expect(button).toHaveStyle({ transform: 'translate3d(40px, 20px, 0)' });
        expect(button.className).toContain('z-50');
    });
});
