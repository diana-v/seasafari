import { TypedObject } from '@portabletext/types';
import { cache } from 'react';

import { client } from '@/lib/sanity';

export interface GiftCardBullet {
    _key: string;
    text: string;
}

export interface GiftCardOption {
    label: string;
    value: number;
}

export interface GiftCardSectionResponse {
    bullets: GiftCardBullet[];
    description: TypedObject | TypedObject[];
    image: string;
    options: GiftCardOption[];
    title: string;
}

export const fetchGiftCardSectionData = cache(async (locale = 'lt', defaultLocale = 'lt'): Promise<GiftCardSectionResponse> => {

    return await client.fetch(
        `
    *[_type == "giftCard"]{
        "title": coalesce(title.[$locale], title.[$defaultLocale], "Missing translation"),
        "description": coalesce(description.[$locale], description.[$defaultLocale], "Missing translation"),
        "bullets": bullets[]{
          _key,
          "text": coalesce(@[$locale], @[$defaultLocale], "Missing translation")
        },
        "image": image.asset->url,
        "options": options[] {
          "label": coalesce(label.[$locale], label.[$defaultLocale], "Missing translation"),
          value,
        }
    }[0]
`,
        { defaultLocale, locale },
        {
            next: {
                revalidate: 604_800,
                tags: ['giftCard']
            }
        }
    )
})
