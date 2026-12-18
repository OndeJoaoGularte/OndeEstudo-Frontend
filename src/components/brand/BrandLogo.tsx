import { BRAND_THEME_DARK, BRAND_THEME_LIGHT } from '../../lib/brand';
import { useBrandTheme } from '../../hooks/useBrandTheme';

type BrandLogoKind = 'logotipo' | 'symbol' | 'mark';

interface BrandLogoProps {
    kind?: BrandLogoKind;
    className?: string;
    forceDark?: boolean;
    alt?: string;
}

export function BrandLogo({
    kind = 'logotipo',
    className = '',
    forceDark = false,
    alt = 'Onde Estudo?',
}: BrandLogoProps) {
    const theme = useBrandTheme();
    const dark = forceDark || theme === BRAND_THEME_DARK;
    const src =
        kind === 'symbol'
            ? dark
                ? '/brand/simbolo-negativo.svg'
                : '/brand/simbolo-roxo.svg'
            : kind === 'mark'
              ? '/brand/interrogacao.svg'
              : dark
                ? '/brand/logotipo-negativo.svg'
                : '/brand/logotipo-roxo.svg';

    return <img src={src} alt={alt} className={className} />;
}

export function applyInitialBrandTheme() {
    const stored = localStorage.getItem('ondeestudo-theme');
    const theme = stored === BRAND_THEME_DARK ? BRAND_THEME_DARK : BRAND_THEME_LIGHT;
    document.documentElement.setAttribute('data-theme', theme);
}
