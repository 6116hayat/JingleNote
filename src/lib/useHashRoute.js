import { useEffect, useState } from 'react';

export function useHashRoute() {
    const parse = () => {
        const hash = window.location.hash.replace(/^#/, '');
        if (!hash || hash === '/') return { route: 'home', params: {} };
        if (hash.startsWith('/open/')) {
            return { route: 'open', params: { data: hash.slice('/open/'.length) } };
        }
        return { route: 'home', params: {} };
    };

    const [state, setState] = useState(parse);

    useEffect(() => {
        const onChange = () => setState(parse());
        window.addEventListener('hashchange', onChange);
        return () => window.removeEventListener('hashchange', onChange);
    }, []);

    return state;
}