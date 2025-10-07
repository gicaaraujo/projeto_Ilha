"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { slideImages } from "../data/SlideData";
import Btn from "./Btn";

export default function Carousel() {
  return (
    <div className="w-1/2 mx-auto py-6">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={2} // Mostra apenas 1 slide por vez
        spaceBetween={30} // Espaçamento entre os slides
        // centeredSlides={true} // Centraliza o slide ativo
        loop={true} // Ativa loop infinito
        navigation
        pagination={{ clickable: true }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        className="rounded-2xl"
      >
        {slideImages.map((image) => (
          <SwiperSlide key={image.id}>
            <img
              src={image.src}
              alt={image.alt}
              width={1600} // Largura original da imagem
              height={800} // Altura original da imagem
              className="block w-full h-auto rounded-lg object-cover"
            />
            <div>
                <Btn name="Reserve já" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}