import { Moon, Sun } from 'lucide-react';
import {
    BRAND_THEME_DARK,
    BRAND_THEME_LIGHT,
    applyBrandTheme,
    readStoredBrandTheme,
} from '../../../lib/brand';
import { useEffect, useState } from 'react';

export function ThemeDropdown() {
    const [theme, setTheme] = useState(readStoredBrandTheme);
    const isDark = theme === BRAND_THEME_DARK;

    useEffect(() => {
        applyBrandTheme(theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(isDark ? BRAND_THEME_LIGHT : BRAND_THEME_DARK);
    };

    return (
        <button
            type="button"
            className="btn btn-ghost btn-circle"
            title={isDark ? 'Usar tema claro' : 'Usar tema noite'}
            aria-label={isDark ? 'Usar tema claro' : 'Usar tema noite'}
            onClick={toggleTheme}
        >
            {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
        </button>
    );
}
