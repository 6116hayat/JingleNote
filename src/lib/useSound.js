import { useCallback, useEffect, useRef, useState } from 'react';

// Tiny synthesized bell + gentle looping pad as data URLs (no binary assets).
// Replace with real files in src/assets/ when available.
const BELL_SRC =
    'data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQ==' /* silent stub: swap for a real bell */;

const MUSIC_SRC = ''; // set to an audio URL to enable background music

export function useSound() {
    const musicRef = useRef(null);
    const [musicOn, setMusicOn] = useState(false);

    useEffect(() => {
        if (!MUSIC_SRC) return;
        const audio = new Audio(MUSIC_SRC);
        audio.loop = true;
        audio.volume = 0.25;
        musicRef.current = audio;
        return () => {
            audio.pause();
            musicRef.current = null;
        };
    }, []);

    const toggleMusic = useCallback(() => {
        const audio = musicRef.current;
        if (!audio) {
            // No asset configured — still flip the toggle so the UI is honest.
            setMusicOn((v) => !v);
            return;
        }
        if (musicOn) {
            audio.pause();
        } else {
            audio.play().catch(() => { });
        }
        setMusicOn((v) => !v);
    }, [musicOn]);

    const playBell = useCallback(() => {
        try {
            const a = new Audio(BELL_SRC);
            a.volume = 0.6;
            a.play().catch(() => { });
        } catch {
            /* noop */
        }
    }, []);

    return { musicOn, toggleMusic, playBell, hasMusic: Boolean(MUSIC_SRC) };
}