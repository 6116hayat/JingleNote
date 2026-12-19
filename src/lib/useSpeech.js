import { useCallback, useEffect, useRef, useState } from 'react';

export function useSpeech() {
    const [speaking, setSpeaking] = useState(false);
    const [supported] = useState(
        () => typeof window !== 'undefined' && 'speechSynthesis' in window
    );
    const utteranceRef = useRef(null);

    const stop = useCallback(() => {
        if (!supported) return;
        window.speechSynthesis.cancel();
        setSpeaking(false);
    }, [supported]);

    const speak = useCallback(
        (text) => {
            if (!supported || !text) return;
            window.speechSynthesis.cancel();
            const u = new SpeechSynthesisUtterance(text);
            u.rate = 0.95;
            u.pitch = 1.05;
            u.onend = () => setSpeaking(false);
            u.onerror = () => setSpeaking(false);
            utteranceRef.current = u;
            window.speechSynthesis.speak(u);
            setSpeaking(true);
        },
        [supported]
    );

    useEffect(() => () => stop(), [stop]);

    return { speak, stop, speaking, supported };
}