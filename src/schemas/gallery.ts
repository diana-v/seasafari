import { cache } from 'react';

import { client } from '@/lib/sanity';

export interface GalleryCard {
    _key: string;
    image: string;
    url?: string;
}

export interface GallerySectionResponse {
    cards: GalleryCard[];
}

export const fetchGallerySectionData = cache(async (locale = 'lt', defaultLocale = 'lt'): Promise<GallerySectionResponse> => {

    return await client.fetch(
        `
    *[_type == "gallery"]{
        "cards": cards[] {
            _key,
            "image": image.asset->url,
            url,
        },
    }[0]
`,
        { defaultLocale, locale },
        {
            next: {
                revalidate: 604_800,
                tags: ['gallery']
            }
        }
    )
})
