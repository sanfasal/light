import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import "swiper/css/effect-fade";
import { Autoplay, Navigation, EffectFade } from "swiper/modules";
import img1 from "../assets/imageSlider/slider001.jpg";
import img2 from "../assets/imageSlider/slider002.jpg";
import img3 from "../assets/imageSlider/slider003.jpg";

const images: string[] = [img1, img2, img3];

const PromoBanner: React.FC = () => {
    const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);
    const [currentSlide, setCurrentSlide] = useState(0);

    const goToSlide = (index: number) => {
        if (swiperInstance) {
            swiperInstance.slideToLoop(index);
        }
    };

    return (
        <div
            className="relative"
            data-aos="zoom-in-up"
            data-aos-duration="1000"
            data-aos-easing="ease-out-cubic"
        >
            <Swiper
                modules={[Autoplay, Navigation, EffectFade]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                speed={1000}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                loop={true}
                navigation={{
                    nextEl: ".swiper-button-next-custom",
                    prevEl: ".swiper-button-prev-custom",
                }}
                onSwiper={setSwiperInstance}
                onSlideChange={(swiper) => setCurrentSlide(swiper.realIndex)}
                className=" overflow-hidden "
            >
                {images.map((img, index) => (
                    <SwiperSlide key={index}>
                        <div className="relative w-full h-48 sm:h-64 md:h-72 lg:h-80">
                            <img
                                src={img}
                                alt={`Banner ${index + 1}`}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </SwiperSlide>
                ))}

                {/* Custom Pagination Dots */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1 z-10">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`rounded-full transition-all duration-300 touch-manipulation ${currentSlide === index
                                ? "w-4 h-2 bg-primary"
                                : "w-2 h-2 bg-primary/50 hover:bg-primary/70"
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                            aria-current={currentSlide === index ? "true" : "false"}
                        />
                    ))}
                </div>
            </Swiper>
        </div>
    );
};

export default PromoBanner;


