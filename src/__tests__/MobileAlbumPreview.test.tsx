import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MobileAlbumPreview from '@/components/board/MobileAlbumPreview';

const getCounterElement = (expectedText: string) =>
    screen.getByText((_content, element) => {
        if (element?.tagName !== 'SPAN') return false;
        const cleanText = element.textContent?.replace(/\s+/g, '') ?? '';
        return cleanText === expectedText;
    });

describe('MobileAlbumPreview', () => {
    it('should display 0 / 10 when there are no pieces on the board', () => {
        render(<MobileAlbumPreview placements={{}} />);

        expect(getCounterElement('0/10')).toBeInTheDocument();
    });

    it('should be updated to 1 / 10 when a shape is placed in one of the slots', () => {
        render(<MobileAlbumPreview placements={{ '1': 'fig-1' }} />);

        expect(getCounterElement('1/10')).toBeInTheDocument();
        expect(screen.getByText(/✓ Listo/i)).toBeInTheDocument();
    });
});
