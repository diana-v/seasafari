'use client'

import * as React from 'react';

export enum Icons {
    arrow = 'arrow',
    arrowRightUp = 'arrow-right-up',
    calendar = 'calendar',
    check = 'check',
    checkCircle = 'check-circle',
    cross = 'cross',
    email = 'email',
    hamburger = 'hamburger',
    makeCommerce = 'makecommerce-logo',
    phone = 'phone',
    pin = 'pin',
    print = 'print',
    propeller = 'propeller',
    securePayment = 'secure-payment',
    spinner = 'spinner',
    star = 'star',
}

interface ComponentProps {
    name: keyof typeof Icons;
}

interface LoadedIcon {
    Icon: React.FC<React.SVGProps<SVGSVGElement>>;
    name: keyof typeof Icons;
}

export const IconComponent: React.FC<ComponentProps & React.SVGProps<SVGSVGElement>> = ({ name, ...rest }) => {
    // The stored icon is a module export, so its reference is stable and not created during render.
    // React.lazy + Suspense is not used, because it delays hydration in WebKit (placeOrder e2e tests).
    // eslint-disable-next-line @eslint-react/static-components
    const [loadedIcon, setLoadedIcon] = React.useState<LoadedIcon | null>(null);

    React.useEffect(() => {
        let isCancelled = false;

        const importIcon = async () => {
            try {
                const importedIcon = await import(`./icons/${Icons[name]}.svg`);

                if (isCancelled) return;

                setLoadedIcon({ Icon: importedIcon.default || importedIcon.ReactComponent, name });
            } catch (error) {
                console.error(`Failed to load icon: ${name}`, error);
            }
        };

        importIcon();

        return () => {
            isCancelled = true;
        };
    }, [name]);

    if (loadedIcon?.name !== name) return null;

    const { Icon } = loadedIcon;

    // eslint-disable-next-line @eslint-react/static-components
    return <Icon data-testid="iconComponent" {...rest} />;
};

IconComponent.displayName = 'IconComponent';
