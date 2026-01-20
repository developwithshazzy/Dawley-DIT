import Contact from "@/components/Contact"
import { ProductCarousel } from "@/components/ProductCarousel"
import RegisterForm from "@/components/RegisterForm"
import AwsCards from "@/components/cards/AwsCards"
import NvtCards from "@/components/cards/NvtCards"
import SC from "@/components/cards/SC"
import SponsorCardsStyling from "@/components/cards/SponserCardsStyling"

export default function Home() {
  return (
    <div className="w-full">
      <ProductCarousel />
      <SC />
      <NvtCards />
      <AwsCards />
      <RegisterForm />
      <SponsorCardsStyling />
      <Contact />
    </div>
  )
}
