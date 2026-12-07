'use client';

import { useEffect } from 'react';

export function ClearPaymentContainer() {
    useEffect(() => {
        // Not aborted on unmount: the cookie must be cleared even if the user leaves the page.
        // eslint-disable-next-line @eslint-react/web-api-no-leaked-fetch
        fetch('/api/clear-payment-cookie', { method: 'POST' });
    }, []);

    return null;
}