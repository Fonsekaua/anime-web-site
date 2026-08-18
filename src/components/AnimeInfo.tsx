import { CgShare } from "react-icons/cg";
import { FaShare } from "react-icons/fa";
import { GrFavorite } from "react-icons/gr";
import { IoBookmarkOutline } from "react-icons/io5";
import TitleAndText from "./TitleAndText";
import Titles from "./Titles";
import Stars from "./Stars";

export default function AnimeInfo() {
    return (
        <section className="w-full bg-white flex items-center justify-center text-mist-900">
            <div className="container py-5 border-b-3 border-b-zinc-300 flex flex-col gap-2 pb-8">
                <div className="w-full flex items-center justify-between">
                    <h2 className="font-bold text-4xl text-mist-900">SOUSOU NO FRIEREN <span className="font-medium text-lg">(2023)</span></h2>

                    <div className="*:flex *:items-center *:gap-2 text-sm font-semibold capitalize">
                        <div>
                            <span>Share</span>
                            <CgShare />
                        </div>
                        <div>
                            <span>Add to watchlist</span>
                            <IoBookmarkOutline />
                        </div>
                    </div>
                </div>

                <div className=" flex items-center justify-between ">
                    <div className="flex flex-col gap-2">
                        <Titles titles={['Adventure','drama','fantasy']} />
                        <Stars quantity="5" />
                    </div>
                      <TitleAndText items={[{title:"Rating",text:"pg"},{title:"running time",text:'28 mins'},{title:'budget',text:'$15,000,000'},{title:'release date',text:'29 september 2023'}]}/>  
                    
                </div>
            </div>
        </section>
    )
}
