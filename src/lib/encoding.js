// Encode a UTF-8 string to base64url (URL-safe, no padding)
function toBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    bytes.forEach((b) => (binary += String.fromCharCode(b)));
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(b64url) {
    const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/');
    const pad = b64.length % 4 === 0 ? '' : '='.repeat(4 - (b64.length % 4));
    const binary = atob(b64 + pad);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
}

export function encodeGreeting({ sender, receiver, message, theme = 'christmas' }) {
    const payload = JSON.stringify({ s: sender, r: receiver, m: message, t: theme });
    return toBase64Url(payload);
}

export function decodeGreeting(encoded) {
    try {
        const data = JSON.parse(fromBase64Url(encoded));
        if (
            typeof data.s !== 'string' ||
            typeof data.r !== 'string' ||
            typeof data.m !== 'string'
        ) {
            return null;
        }
        const sender = data.s.trim();
        const receiver = data.r.trim();
        const message = data.m.trim();
        if (!sender || !receiver || !message) return null;
        const theme = data.t === 'newyear' ? 'newyear' : 'christmas';
        return { sender, receiver, message, theme };
    } catch {
        return null;
    }
}

export function buildShareUrl(greeting) {
    const encoded = encodeGreeting(greeting);
    const base = `${window.location.origin}${window.location.pathname}`;
    return `${base}#/open/${encoded}`;
}