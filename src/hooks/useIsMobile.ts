import { useEffect, useState } from 'react';

export const useIsMobile = (breakpointPx = 768) => {
    const [isMobile, setIsMobile] = useState(() => {
        if (typeof window === 'undefined') return false;
        return window.innerWidth < breakpointPx;
    });

    useEffect(() => {
        const mediaQuery = window.matchMedia(`(max-width:${breakpointPx - 1}px)`);

        const handleChange = () => {
            setIsMobile(mediaQuery.matches);
        };

        handleChange();
        mediaQuery.addEventListener('change', handleChange);

        return mediaQuery.removeEventListener('change', handleChange);
    }, [breakpointPx]);

    return isMobile;
};
