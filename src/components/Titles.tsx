type Props = {
    titles: string[]
}



export default function Titles({ titles }: Props) {
    return (
        <div className="flex items-center gap-2 ">
            {titles.map((item, index) => (
                <div key={index} className="flex items-center gap-4 font-medium text-lg ">
                    <h2 className="capitalize ">{item}</h2>
                    {
                        index < titles.length - 1   && (
                            <span>|</span>
                        )
                    }
                </div>
            ))}
        </div>
    )
}