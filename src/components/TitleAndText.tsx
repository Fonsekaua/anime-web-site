import { IoChevronForward } from "react-icons/io5"

type Item = {
    title: string
    text: string
}

type Props = {
    items: Item[]
}

export default function TitleAndText({ items }: Props) {
    return (
        <div className="flex gap-10">
            {items.map(({ title, text }, index) => (
                <div className="flex items-center relative justify-between" key={index}>
                    <div className="flex flex-col" key={index}>
                        <h2 className="font-bold text-shadow-md">{title}</h2>
                        <div className="flex items-center gap-2">
                            <p className="text-lg font-medium">{text}</p>
                            {index < items.length - 1 && (
                                <div className=" flex items-center justify-end bottom-3 text-zinc-400">
                                    <IoChevronForward size={25}/>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}