import { TypedObject } from '@portabletext/types';
import { cache } from 'react';

import { client } from '@/lib/sanity';

export interface FAQItem {
    _key: string;
    content: TypedObject | TypedObject[];
    title: string;
}

export interface FAQSectionResponse {
    description: TypedObject | TypedObject[];
    faq: FAQItem[];
    title: string;
}

export const fetchFAQSectionData = cache(async (locale = 'lt', defaultLocale = 'lt'): Promise<FAQSectionResponse> => {

    return await client.fetch(
        `
    *[_type == "faq"]{
        "title": coalesce(title.[$locale], title.[$defaultLocale]),
        "description": coalesce(description.[$locale], description.[$defaultLocale]),
        "faq": frequentlyAskedQuestions[] {
            _key,
            "title": coalesce(title.[$locale], title.[$defaultLocale], "Missing translation"),
            "content": coalesce(content.[$locale], content.[$defaultLocale], "Missing translation"),
        },
    }[0]
`,
        { defaultLocale, locale },
        {
            next: {
                revalidate: 604_800,
                tags: ['faq']
            }
        }
    )
})
