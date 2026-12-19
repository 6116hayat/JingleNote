export const THEMES = {
    christmas: {
        id: 'christmas',
        label: 'Christmas',
        // CSS variables consumed by the themed wrapper
        vars: {
            '--bg': '#F8F0DF',
            '--primary': '#A83232',
            '--secondary': '#234B36',
            '--accent': '#C6A15B',
        },
        heroTitle: 'Some wishes deserve a little magic.',
        heroKicker: 'A little magic, delivered',
        receiverLine: (name) => `A Christmas letter arrived for ${name}…`,
        cta: 'Write a Letter',
        seal: '★',
    },
    newyear: {
        id: 'newyear',
        label: 'New Year',
        vars: {
            '--bg': '#0F1B2D',
            '--primary': '#C6A15B',
            '--secondary': '#F8F0DF',
            '--accent': '#6FB3D9',
        },
        heroTitle: 'Some wishes deserve a fresh start.',
        heroKicker: 'A little sparkle, delivered',
        receiverLine: (name) => `A New Year wish arrived for ${name}…`,
        cta: 'Write a Wish',
        seal: '✦',
    },
};

export const getTheme = (id) => THEMES[id] || THEMES.christmas;