'use client';

import * as React from 'react';
import { createPortal } from 'react-dom';

interface ContainerProps {
    children: React.ReactNode;
}

const unsubscribe = () => {
    // The modal root never changes, so there is nothing to unsubscribe.
};
const subscribe = () => unsubscribe;
const getModalRoot = () => document.querySelector('#modal');
const getServerModalRoot = () => null;

export const ClientOnlyPortalContainer: React.FC<ContainerProps> = ({ children }) => {
    const modalRoot = React.useSyncExternalStore(subscribe, getModalRoot, getServerModalRoot);

    return modalRoot ? createPortal(children, modalRoot) : null;
};
