
type Props = {
    title: string
    lines: string[]
}
export default function List(props: Props) {
  return (
    <div className="text-zinc-950 w-72 flex flex-col gap-2">
       <h2 className="text-3xl font-bold">
            {props.title}
       </h2>
       <ul>
            {
                props.lines.map((line,index) => (
                    <li key={index} className="font-medium text-lg mb-5">
                        {line}
                    </li>
                ))
            }
       </ul>
    </div>
  )
}
