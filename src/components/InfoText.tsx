type Props = {
    title: string
    text: string
}
export default function InfoText({title,text}:Props) {
  return (
    <div className="flex flex-col gap-1">
        <h2 className="font-bold uppercase text-md">{title}</h2>
        <p className="font-medium text-sm">{text}</p>
    </div>
  )
}
