export const BRAND_THEME_LIGHT = 'ondeestudo';
export const BRAND_THEME_DARK = 'ondeestudo-noite';
export const BRAND_THEME_STORAGE_KEY = 'ondeestudo-theme';

export type BrandTheme = typeof BRAND_THEME_LIGHT | typeof BRAND_THEME_DARK;

export type KnowledgeArea = 'linguagens' | 'matematica' | 'natureza' | 'humanas';

export const KNOWLEDGE_AREAS: Record<
    KnowledgeArea,
    { label: string; color: string; text: string }
> = {
    linguagens: { label: 'Linguagens', color: '#FF3562', text: '#D6194A' },
    matematica: { label: 'Matemática', color: '#2F6BFF', text: '#1F55E0' },
    natureza: { label: 'Ciências da Natureza', color: '#12B76A', text: '#027A48' },
    humanas: { label: 'Ciências Humanas', color: '#FF8A00', text: '#B54708' },
};

const SUBJECT_AREA: Record<string, KnowledgeArea> = {
    Artes: 'linguagens',
    Espanhol: 'linguagens',
    Inglês: 'linguagens',
    Literatura: 'linguagens',
    Português: 'linguagens',
    Redação: 'linguagens',
    Matemática: 'matematica',
    Biologia: 'natureza',
    Física: 'natureza',
    Química: 'natureza',
    Filosofia: 'humanas',
    Geografia: 'humanas',
    História: 'humanas',
    Sociologia: 'humanas',
};

export function getSubjectArea(subjectName: string) {
    const area = SUBJECT_AREA[subjectName];
    return area ? KNOWLEDGE_AREAS[area] : null;
}

export function getSubjectAreaTextColor(subjectName: string) {
    const area = getSubjectArea(subjectName);
    if (!area) return null;
    const isDark = document.documentElement.getAttribute('data-theme') === BRAND_THEME_DARK;
    return isDark ? area.color : area.text;
}

export function isBrandTheme(value: string | null): value is BrandTheme {
    return value === BRAND_THEME_LIGHT || value === BRAND_THEME_DARK;
}

export function applyBrandTheme(theme: BrandTheme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(BRAND_THEME_STORAGE_KEY, theme);
}

export function readStoredBrandTheme(): BrandTheme {
    const stored = localStorage.getItem(BRAND_THEME_STORAGE_KEY);
    return isBrandTheme(stored) ? stored : BRAND_THEME_LIGHT;
}
