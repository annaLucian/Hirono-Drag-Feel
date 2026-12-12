import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import DropItem from '@/components/board/DropItem';
import type { EmotionZoneItem } from '@/types/emotionZoneitem';
import type { EmotionIconType } from '@/types/emotionType';

vi.mock('@dnd-kit/core', () => ({
    useDroppable: vi.fn(() => ({
        setNodeRef: vi.fn(),
        isOver: false,
    })),
}));

vi.mock('./EmotionIcon', () => ({
    default: ({ type }: { type: string }) => <span data-testid="emotion-icon">{type}</span>,
}));

const mockZone = {
    id: 1,
    title: 'RABIA',
    code: '#01',
    cardClass: 'bg-red-100',
    emotionPhrase: 'Ganas de explotar',
    iconType: '' as EmotionIconType,
    hintText: 'Pista de prueba para rabia',
    archiveLabel: 'ARCHIVO',
    statusText: 'PENDIENTE',
    imageUrl: '/img/rabia-zone.jpg',
    isFilled: false,
} satisfies EmotionZoneItem;

describe('DropItem', () => {
    it('renders zone details, hint and status when not matched', () => {
        render(<DropItem zoneCharapter={mockZone} isMatched={false} disableDrop={true} />);

        expect(screen.getByText('RABIA')).toBeInTheDocument();
        expect(screen.getByText('#01')).toBeInTheDocument();
        expect(screen.getByText('Ganas de explotar')).toBeInTheDocument();
        expect(screen.getByText('Pista de prueba para rabia')).toBeInTheDocument();
        expect(screen.getByText('PENDIENTE')).toBeInTheDocument();
    });

    it('renders matched image and "✓ LISTO" when matched with figureImageUrl', () => {
        render(
            <DropItem
                zoneCharapter={mockZone}
                isMatched={true}
                figureImageUrl="/img/rabia.jpg"
                matchedLabel="Hirono Rabia"
                disableDrop={true}
            />
        );

        const img = screen.getByRole('img', { name: 'Hirono Rabia' });
        expect(img).toHaveAttribute('src', '/img/rabia.jpg');
        expect(screen.queryByText('Pista de prueba para rabia')).not.toBeInTheDocument();
        expect(screen.getByText('✓ LISTO')).toBeInTheDocument();
    });

    it('shows "✓ LISTO" even if figureImageUrl is not provided', () => {
        render(<DropItem zoneCharapter={mockZone} isMatched={true} disableDrop={false} />);

        expect(screen.getByText('✓ LISTO')).toBeInTheDocument();
        expect(screen.getByText('Pista de prueba para rabia')).toBeInTheDocument();
    });
});
