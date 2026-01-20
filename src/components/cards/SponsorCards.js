import SponserCardsStyling from "@/components/cards/SponserCardsStyling";

export default function SponsorCards() {
    const SponsorCards = [
        {
            id: "01",
            image: "Navttc.jpg",
        },
        {
            id: "02",
            image: "PM-Youth.jpg",
        },
        {
            id: "03",
            image: "LahoreChamber.png",
        },
        {
            id: "03",
            image: "US.png",
        }, 
    ];

    return (
        <div className="flex  justify-center items-center" >
            <div className="grid grid-cols-4 gap-30 p-10 h-[250] w-[80%]">
                {SponsorCards.map((post, index) => (
                    <SponserCardsStyling
                        key={index}
                        id={post.id}
                        image={post.image}
                    />
                ))}
            </div>
        </div>
    );
}