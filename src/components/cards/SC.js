"use client"

import Card from "@/components/cards/SC-Styling"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

export default function BlogPage() {
  const shortCourses = [
    { id: "01", title: "AI Website Development", image: "WebsiteDevelopment.jpg" },
    { id: "02", title: "AI Digital Marketing (Ads & Analytics)", image: "DigitalMarketing.jpg" },
    { id: "03", title: "Cyber Security & Artificial Intelligence", image: "CS&AI.jpg" },
    { id: "04", title: "AI E-Commerce On Shopify", image: "Shopify.jpg" },
  ]

  return (
    <div className="bg-[#F5F5F5] pb-10">
      <div className="flex flex-col justify-center items-center space-y-3 pt-14 mb-8">
        <h5 className="font-bold text-[#18185E]">SHORT COURSES</h5>
        <h2 className="font-bold text-3xl">Your Skills, Your Future</h2>
        <p className="text-[#18185E] text-sm">
          Fast-Track Your Careee With Certified Short Courses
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
          {shortCourses.map((post, index) => (
            <CarouselItem
              key={index}
              className="md:basis-1/3  sm:basis-1/2 basis-full"
            >
              <Card
                id={post.id}
                title={post.title}
                image={post.image}
              />
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}