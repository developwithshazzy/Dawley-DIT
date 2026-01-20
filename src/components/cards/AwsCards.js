"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"

export default function AwsCards() {
    const AwsCards = [
        { id: "01", image: "/AbubakarAWS.jpg" },
        { id: "02", image: "/ShahzamanAWS.jpg" },
        { id: "03", image: "/RayanAWS.jpg" },
         { id: "04", image: "/ShahzamanAWS.jpg" },
        { id: "05", image: "/RayanAWS.jpg" },
    ]

    const [api, setApi] = useState()
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        if (!api) return
        setCurrent(api.selectedScrollSnap())
        api.on("select", () => {
            setCurrent(api.selectedScrollSnap())
        })
    }, [api])

    return (
        <section className="bg-[#F5F5F5] h-150">
            {/* Heading */}
            <div className="text-center space-y-4  px-4">
                <h5 className="font-bold text-[#18185E] tracking-widest">
                    GLOBAL RECOGNITION
                </h5>
                <h2 className="font-bold text-3xl md:text-4xl">
                    Our AWS Certified Solution Architect Students
                </h2>
                <p className="text-[#18185E] max-w-3xl mx-auto text-sm md:text-base">
                    We take pride in our students who have earned international certifications
                    from Amazon Web Services (AWS).
                </p>
            </div>

            {/* Carousel */}
            <div className="max-w-6xl mx-auto px-4">
                <Carousel
                    setApi={setApi}
                    opts={{ loop: true }}
                    plugins={[
                        Autoplay({
                            delay: 3000,
                            stopOnInteraction: false,
                        }),
                    ]}
                >
                    <CarouselContent>
                        {AwsCards.map((item) => (
                            <CarouselItem
                                key={item.id}
                                className="md:basis-1/3 sm:basis-1/2 basis-full"
                            >
                                <div className="p-2">
                                    <div className="rounded-lg overflow-hidden shadow-lg bg-[#1f2d3d]">
                                        <Image
                                            src={item.image}
                                            alt="AWS Certified"
                                            width={500}
                                            height={350}
                                            className="w-full h-auto object-cover"
                                        />
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                </Carousel>

                {/* DOTS */}
                {/* DOTS */}
                <div className="flex justify-center items-center gap-3 mt-6">
                    {AwsCards.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => api?.scrollTo(index)}
                            className={`transition-all duration-300 rounded-full ${current === index
                                    ? "w-6 h-2 bg-blue-600"
                                    : "w-2 h-2 bg-gray-400"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}