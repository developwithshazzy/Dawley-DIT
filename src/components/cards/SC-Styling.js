export default function SCStyling({ title, image }) {
  return (
    <div className="shadow-md shadow-gray-700 bg-white">
      <img
        src={image}
        alt={title}
        className="mb-3 w-full  object-cover"
      />

      <h2 className="text-xl text-center h-16 flex items-center justify-center font-bold mb-1 text-[#18185E]">
        {title}
      </h2>

      <a
        href="#about"
        className="inline-block mt-2 text-white bg-[#18185E] w-full text-center py-2 text-sm font-bold transition"
      >
        Enroll Now --
      </a>
    </div>
  )
}