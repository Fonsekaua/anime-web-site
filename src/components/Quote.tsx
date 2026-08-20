type Props = {
    quote: string
    author: string
}
export default function Quote(props: Props) {
  return (
    <div className="w-full py-10 text-lg bg-mist-100 flex flex-col items-center justify-center gap-2">
        <h2 className="text-zinc-700 font-extralight italic">
            {`" ${props.quote} "`}
        </h2>
        <p className="text-zinc-900 font-bold flex items-center gap-0.5"> <span className="inline-block w-5 h-0.5 bg-zinc-900"></span>{props.author}</p>
    </div>
  )
}
