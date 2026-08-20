import { IconType } from "react-icons";
import { FaRegStar, FaStar } from "react-icons/fa";

type Props = {
    quantity: number
    size: number
}
export default function Stars(props:Props) {
        const stars:IconType[] = [FaRegStar,FaRegStar,FaRegStar,FaRegStar,FaRegStar];
        for(let i = 0; i < Number(props.quantity);i++) {
            stars[i] = FaStar
        }
    return (
        
        
                stars.map((Star,index) => (
                    <Star size={props.size} key={index} />
                ))
            
       
    )
}
