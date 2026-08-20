import Image from "next/image";
import Stars from "./Stars";

type Props = {
    cover: string
    quantity: number 
    title: string
    years: string
}
export default function CardAnime(props: Props) {
    
    return (
        <div className="flex w-52 flex-col gap-2 items-center justify-center"> 
            <div className="relative w-52 rounded-md overflow-hidden h-72">
                <Image
                    fill
                    src={props.cover || "https://placehold.net/default.png"}
                    alt="cover anime"
                    priority
                    className="object-cover"
                />
            </div>
            <div className="flex flex-col gap-1">
                <div className="w-full flex items-center justify-between px-5">
                    <Stars quantity={props.quantity || 0} size={14} />
                </div>
                <h2 className="uppercase font-semibold tracking-widest text-center text-sm line-clamp-2 flex-wrap">{props.title || "Anime Title"}</h2>
                <div className="font-extralight flex flex-col text-sm items-center justify-center">
                    <p>TV SERIES</p>
                    <p>{`(${props.years || "20xx"})`}</p>
                </div>
            </div>
        </div>
    )
}
