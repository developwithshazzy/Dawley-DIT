export default function NvtStyling({ title, image }) {
    return (
        <div className="shadow-xl">
            <img
                src={image}
                alt={title}
                className="mb-3 w-full h-56 object-cover"
            />

            <h2 className="text-xl h-20 text-center px-7 flex justify-center items-center font-bold text-[#18185E]">{title}</h2>
            <div className="bg-[#18185E] w-full flex justify-center items-center h-9">
                <span style={{ backgroundColor: "#E11D2A" }}
                    className="text-white text-center text-xs py-1 px-6 rounded-full font-bold transition">
                    Starting Soon
                </span>
            </div>
            
        </div>
    );
}