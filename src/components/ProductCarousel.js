"use client"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Button } from "./ui/button"

export function ProductCarousel() {
  return (
    <Carousel className="w-full overflow-x-hidden">
      <CarouselContent>
        <CarouselItem className="h-[420px] flex items-center px-[100px]  bg-[url('/Dawley-banner1.jpg')] bg-cover bg-center">
          <div className="w-[60%] text-white space-y-3">
             <h1 className="text-5xl font-bold">Become a Software Engineer</h1>
            <p className="font-semibold"> Build your career with Pakistan's Most advance Software Engineering Course. Learn 25+ modern technologies, work on 200+ industrial project, and secure your future in tech with 100% of Job Placement</p>
            <Button>Apply Now</Button>

          </div>
        </CarouselItem>
        <CarouselItem className="h-[420px] flex items-center px-[100px] bg-[url('/Dawley-banner2.jpg')] bg-cover bg-center">
          <div className="w-[60%] text-white space-y-3">
            <h1 className="text-5xl font-bold">Become a Cyber Security Expert</h1>
            <p className="font-semibold">Learn how to protect systems,data, and networks from cyber threats.Dawley Institute's Cyber Security Program equips you eith real-world skills in ethical hacking, network defence, and cyber forensic's preparing you for global career opportunities.</p>
            <Button>Apply Now</Button>
          </div>
        </CarouselItem>
        <CarouselItem className="h-[420px] flex items-center px-[100px] bg-[url('/Dawley-banner3.jpg')] bg-cover bg-center">
          <div className="w-[60%] text-white space-y-3">
            <h1 className="text-5xl font-bold">Master Artificial Intelligence with Python Programming</h1>
            <p className="font-semibold">Turn Code into Intelligence Learn how to design smart systems and intelligent applications using Python. Dawley Institute’s AI with Python Program combines data science, machine learning, and real-world projects to prepare you for global tech careers and freelance opportunities.</p>
            <Button>Apply Now</Button>
          </div>
        </CarouselItem>
        <CarouselItem className="h-[420px] flex items-center px-[100px] bg-[url('/Dawley-banner4.jpg')] bg-cover bg-center">
          <div className="w-[68%] text-white space-y-3">
            <h1 className="text-5xl font-bold">Build your Skills with Pakistan’s most Practical Based Training Institute</h1>
            <p className="font-semibold">Through hands-on projects, expert mentorship & industry driven training. At Dawley Institute, we turn your potential into professional success preparing you for a high-paying career in the global tech industry.</p>
            <Button>Apply Now</Button>
          </div>
        </CarouselItem>
      </CarouselContent>

      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  )
}
