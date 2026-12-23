import { useCallback, useEffect, useRef, useState } from 'react';

const MUSIC_SOURCES = {
    christmas: '/christ1.mp3',
    newyear: '/year1.mp3',
};

export function useSound(theme = 'christmas') {
    const musicRef = useRef(null);
    const bellRef = useRef(null);
    const [musicOn, setMusicOn] = useState(false);

    useEffect(() => {
        const audio = new Audio(MUSIC_SOURCES[theme] || MUSIC_SOURCES.christmas);
        audio.loop = true;
        audio.volume = 0.25;
        musicRef.current = audio;
        audio.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false));
        return () => {
            audio.pause();
            musicRef.current = null;
        };
    }, [theme]);

    const startMusic = useCallback(() => {
        const audio = musicRef.current;
        if (!audio) return Promise.resolve();
        return audio.play().then(() => setMusicOn(true)).catch(() => setMusicOn(false));
    }, []);

    const toggleMusic = useCallback(() => {
        const audio = musicRef.current;
        if (!audio) return;
        if (musicOn) {
            audio.pause();
            setMusicOn(false);
        } else {
            void startMusic();
        }
    }, [musicOn, startMusic]);

    const playBell = useCallback(() => {
        if (!bellRef.current) {
            bellRef.current = new Audio('/bell ring.mp3');
            bellRef.current.volume = 0.6;
        }
        bellRef.current.currentTime = 0;
        bellRef.current.play().catch(() => { });
    }, []);

    return { musicOn, toggleMusic, startMusic, playBell, hasMusic: true };
}
