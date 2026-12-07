import { TypedObject } from '@portabletext/types';
import { cache } from 'react';

import { client } from '@/lib/sanity';

export interface AboutSectionResponse {
    benefits?: Benefit[];
    description?: TypedObject | TypedObject[];
    image: string;
    title: string;
}

export interface Benefit {
    _key: string;
    description: TypedObject | TypedObject[];
    image: string;
    title: string;
}

export const fetchAboutSectionData = cache(async (locale = 'lt', defaultLocale = 'lt'): Promise<AboutSectionResponse> => {

    return await client.fetch(
        `
    *[_type == "about"]{
        "title": coalesce(title.[$locale], title.[$defaultLocale], "Missing translation"),
        "image": image.asset->url,
        "description": coalesce(description.[$locale], description.[$defaultLocale]),
        "benefits": benefits[] {
            _key,
            "title": coalesce(title.[$locale], title.[$defaultLocale], "Missing translation"),
            "description": coalesce(description.[$locale], description.[$defaultLocale], "Missing translation"),
            "image": image.asset->url
        }
    }[0]
`,
        { defaultLocale, locale },
        {
            next: {
                revalidate: 604_800,
                tags: ['about']
            }
        }
    )
})
