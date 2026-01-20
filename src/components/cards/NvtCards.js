"use client"

import NvtStyling from "@/components/cards/NvtStyling"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

export default function NvtCards() {
  const NvtCards = [
    {
      id: "01",
      title: "Cloud Computing (AWS)",
      image: "AWS-Cloud.jpg",
    },
    {
      id: "02",
      title: "Advance Web Application Development",
      image: "AdvanceWeb.jpg",
    },
    {
      id: "03",
      title: "Cyber Security (CEH, CHFI)",
      image: "CyberSecurity.jpg",
    },
    {
      id: "03",
      title: "Cyber Security (CEH, CHFI)",
      image: "CyberSecurity.jpg",
    },
  ]

  return (
    <div className="bg-[#F5F5F5] pb-10">
      <div className="flex flex-col justify-center items-center space-y-3 pt-14 mb-8">
        <h2 className="font-bold text-3xl">NAVTTC Courses</h2>
        <p className="text-[#18185E] text-sm">
          From Skills To Jobs, Your Career Starts Here
        </p>
      </div>

      {/* 🔥 CAROUSEL START */}
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 3000,
            stopOnInteraction: false,
          }),
        ]}
        className="w-full px-20"
      >
        <CarouselContent>
          {NvtCards.map((post, index) => (
            <CarouselItem
              key={index}
              className="md:basis-1/3 sm:basis-1/2 basis-full"
            >
              <NvtStyling
                id={post.id}
                title={post.title}
                image={post.image}
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Arrows */}
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
      {/* 🔥 CAROUSEL END */}
    </div>
  )
}