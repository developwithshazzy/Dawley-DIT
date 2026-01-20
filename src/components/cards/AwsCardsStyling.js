export default function AwsCardsStyling({ image }) {
  return (
    <div className="bg-[#1E293B] rounded-lg overflow-hidden shadow-xl">
      <img
        src={image}
        alt="AWS Certified"
        className="w-full h-auto object-cover"
      />
    </div>
  )
}