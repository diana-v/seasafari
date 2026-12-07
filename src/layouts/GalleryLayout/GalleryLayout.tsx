import Link from 'next/link';
import * as React from 'react';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/navigation';

import { IconComponent } from '@/components/Icon/IconComponent';
import { ImageContainer } from '@/containers/Image/ImageContainer';

export interface GalleryProps {
    cards?: CardsType[];
}

interface CardsType {
    _key: string;
    image?: string;
    url?: string;
}

export const GalleryLayout: React.FC<GalleryProps> = ({ cards }) => {
    if (!cards?.length) {
        return null;
    }

    return (
        <div className="pt-8 md:pt-16 lg:pt-24 isolation-isolate">
            <div className="mx-auto px-4 flex flex-col items-center gap-6 md:gap-10 lg:gap-16">
                {cards.length > 0 && (
                    <div className="flex-grow w-full">
                        <Swiper
                            breakpoints={{
                                768: {
                                    slidesPerView: 'auto',
                                },
                            }}
                            className="w-full"
                            modules={[Navigation]}
                            navigation={{
                                nextEl: '.next',
                                prevEl: '.prev',
                            }}
                            slidesPerView={1}
                            spaceBetween={20}
                        >
                            {cards.map((card) => (
                                <SwiperSlide className="!h-96 md:!w-auto shadow-md rounded-3xl" key={card._key}>
                                    {card.url ? (
                                        <Link aria-label={card.url} href={card.url} prefetch={false} target="_blank">
                                            {card.image && (
                                                <ImageContainer
                                                    classNames={{
                                                        image: 'h-full w-full flex-grow object-cover rounded-3xl',
                                                        root: 'h-full',
                                                    }}
                                                    height={500}
                                                    sizes="(max-width: 768px) 100vw, 500px"
                                                    src={card.image}
                                                    width={500}
                                                />
                                            )}
                                        </Link>
                                    ) : (
                                        card.image && (
                                            <ImageContainer
                                                classNames={{
                                                    image: 'h-full w-full flex-grow rounded-3xl',
                                                    root: 'h-full',
                                                }}
                                                height={500}
                                                sizes="(max-width: 768px) 100vw, 500px"
                                                src={card.image}
                                                width={500}
                                            />
                                        )
                                    )}
                                </SwiperSlide>
                            ))}
                            <div className="prev absolute left-4 top-0 z-10 flex h-full items-center justify-center sm:left-8 lg:left-10 [&.swiper-button-disabled_>_svg]:opacity-30 [&.swiper-button-disabled_>_svg]:cursor-default">
                                <IconComponent
                                    className="rotate-180 opacity-70 bg-grey-50 shadow-md rounded-full p-4 lg:p-6 h-12 w-12 lg:h-16 lg:w-16 text-blue-800 cursor-pointer"
                                    name="arrow"
                                />
                            </div>

                            <div className="next absolute right-4 top-0 z-10 flex h-full items-center justify-center sm:right-8 lg:right-10 [&.swiper-button-disabled_>_svg]:opacity-30 [&.swiper-button-disabled_>_svg]:cursor-default">
                                <IconComponent
                                    className="opacity-70 bg-grey-50 shadow-md rounded-full p-4 lg:p-6 h-12 w-12 lg:h-16 lg:w-16 text-blue-800 cursor-pointer"
                                    name="arrow"
                                />
                            </div>
                        </Swiper>
                    </div>
                )}
            </div>
        </div>
    );
};
