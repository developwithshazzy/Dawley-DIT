import Image from "next/image"

export default function SponsorCardsStyling() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-full mx-auto px-4">
        
        <div className="flex flex-wrap items-center justify-center gap-16 md:gap-24 lg:gap-32 xl:40">
          
          {/* NAVTTC */}
          <div className="flex items-center justify-center">
            <Image
              src="/Navttc.jpg"
              alt="NAVTTC"
              width={180}
              height={180}
              className="object-contain"
            />
          </div>

          {/* Prime Minister Youth Programme */}
          <div className="flex items-center justify-center">
            <Image
              src="/PM-Youth.jpg"
              alt="Prime Minister Youth Programme"
              width={220}
              height={180}
              className="object-contain"
            />
          </div>

          {/* Lahore Chamber of Commerce */}
          <div className="flex items-center justify-center">
            <Image
              src="/LahoreChamber.png"
              alt="Lahore Chamber of Commerce"
              width={340}
              height={80}
              className="object-contain"
            />
          </div>

          {/* United Software */}
          <div className="flex items-center justify-center">
            <Image
              src="/US.png"
              alt="United Software"
              width={280}
              height={80}
              className="object-contain"
            />
          </div>

        </div>
      </div>
    </section>
  )
}
