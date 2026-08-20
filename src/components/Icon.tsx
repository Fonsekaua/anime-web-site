import { IconType } from "react-icons";
type Props = {
    Icon: IconType
    text: string
}
export default function Icon(props: Props) {
  return (
    <div className="flex flex-col items-center gap-1">
        <props.Icon size={50} className="text-sky-600" />
        <p>{props.text}</p>
    </div>
  )
}
