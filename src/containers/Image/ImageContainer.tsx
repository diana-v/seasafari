'use client';

import cn from 'clsx';
import Image, { ImageProps } from 'next/image';
import * as React from 'react';

import { imagePlaceholder } from '@/lib/imagePlaceholder';

export interface ImageContainerProps extends Partial<ImageProps> {
    classNames?: {
        image?: string;
        root?: string;
    };
    hasPlaceholder?: boolean;
}

export const ImageContainer: React.FC<ImageContainerProps> = ({ alt = '', className, classNames, hasPlaceholder = true, sizes, src, ...restProps }) => {
    const imageErrorHandler = React.useCallback((e: React.BaseSyntheticEvent) => {
        e.target.parentNode.parentNode.classList.add('none');
    }, []);

    if (!src) {
        return null;
    }

    return (
        <div className={cn('select-none flex relative', classNames?.root)}>
            <Image
                alt={alt}
                blurDataURL={src?.toString().includes('http') ? imagePlaceholder() : undefined}
                className={cn(classNames?.image, className)}
                loading="lazy"
                onError={imageErrorHandler}
                placeholder={hasPlaceholder ? "blur" : undefined}
                sizes={sizes}
                src={src}
                {...restProps}
            />
        </div>
    );
};
