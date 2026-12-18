import { useEffect, useState } from 'react';
import { BRAND_THEME_DARK, BRAND_THEME_LIGHT, type BrandTheme } from '../lib/brand';

function readTheme(): BrandTheme {
    return document.documentElement.getAttribute('data-theme') === BRAND_THEME_DARK
        ? BRAND_THEME_DARK
        : BRAND_THEME_LIGHT;
}

export function useBrandTheme() {
    const [theme, setTheme] = useState<BrandTheme>(readTheme);

    useEffect(() => {
        const observer = new MutationObserver(() => setTheme(readTheme()));
        observer.observe(document.documentElement, {
            attributes: true,
            attributeFilter: ['data-theme'],
        });
        return () => observer.disconnect();
    }, []);

    return theme;
}
