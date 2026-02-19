export const AdonisTheme = {
    colors: {
        background: '#050505',
        surface: '#111111',
        glass: 'rgba(255, 255, 255, 0.08)',
        glassBorder: 'rgba(255, 255, 255, 0.12)',
        primary: '#7000FF', // Electric Indigo
        secondary: '#00F0FF', // Neon Cyan
        accent: '#FF00E5', // Cyber Magenta
        text: '#FFFFFF',
        textMuted: '#888888',
        success: '#00FF66',
        warning: '#FFCC00',
        danger: '#FF3B30',
    },
    spacing: {
        xs: 4,
        sm: 8,
        md: 16,
        lg: 24,
        xl: 32,
        xxl: 48,
    },
    roundness: {
        sm: 8,
        md: 16,
        lg: 24,
        full: 9999,
    },
    typography: {
        h1: {
            fontSize: 32,
            fontWeight: '800' as const,
            color: '#FFFFFF',
        },
        h2: {
            fontSize: 24,
            fontWeight: '700' as const,
            color: '#FFFFFF',
        },
        subtitle: {
            fontSize: 18,
            fontWeight: '600' as const,
            color: '#FFFFFF',
        },
        body: {
            fontSize: 16,
            color: '#FFFFFF',
        },
        caption: {
            fontSize: 12,
            color: '#888888',
        },
    }
};
