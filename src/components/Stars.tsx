import { FaStar } from "react-icons/fa";


export default function Stars({quantity}:{quantity:string}) {
    return (
        <div className="flex items-center gap-3"    >
            {Array.from({ length: Number(quantity) }).map((_, index) => (
                <FaStar key={index} size={20} />
            ))}
        </div>
    )
}
