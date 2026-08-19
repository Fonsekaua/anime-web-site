import { CgShare } from "react-icons/cg";
import { IoBookmarkOutline } from "react-icons/io5";
import TitleAndText from "./TitleAndText";
import Titles from "./Titles";
import Stars from "./Stars";
import InfoText from "./InfoText";
import Icon from "./Icon";
import { FaCamera, FaFlag, FaQuoteLeft, FaUser } from "react-icons/fa";

import { FcClapperboard } from "react-icons/fc";
import { GiClapperboard, GiInfo, GiPhotoCamera, GiPlayButton, GiTrophy, GiTrophyCup } from "react-icons/gi";
import { FaCircleInfo } from "react-icons/fa6";
import { BiSolidQuoteAltLeft } from "react-icons/bi";
import VideoPlayer from "./VideoPlayer";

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

                <div className=" flex items-center justify-between">
                    <div className="flex flex-col gap-2">
                        <Titles titles={['Adventure', 'drama', 'fantasy']} />
                        <Stars quantity="5" />
                    </div>
                    <TitleAndText items={[{ title: "Rating", text: "pg" }, { title: "running time", text: '28 mins' }, { title: 'budget', text: '$15,000,000' }, { title: 'release date', text: '29 september 2023' }]} />
                </div>
                <div className="flex items-start justify-between h-fit gap-5">
                    <div className="flex items-center gap-5">
                        <img className="w-72 h-96 rounded-md" src="https://i0.wp.com/www.otakupt.com/wp-content/uploads/2023/08/Frieren-Beyond-Journeys-End-anime-visual-2-1.jpg?resize=696%2C984&ssl=1" alt="" />
                        <div className="flex flex-col justify-between h-96  w-56  ">
                            <InfoText title="Synopsis: " text="The elf Frieren and her companions have defeated the Demon King and brought peace to the world after a decade-long journey" />
                            <InfoText title="cast: " text="Atsumi Tanezaki, Kana Ichinose,Chiaki Kobayashi, Nobuhiko, Okamoto, Hiroki Touchi" />
                            <button className="uppercase w-fit font-medium bg-zinc-900 p-2 px-5 rounded-sm text-white">
                                Read more
                            </button>
                        </div>
                    </div>
                    <div >
                        <div className="flex items-center gap-6 pb-5 border-b-2 border-b-zinc-300">
                            <Icon Icon={GiClapperboard} text="watch trailer" />
                            <span className="text-transparent inline-block w-0.5 h-14 rounded-full bg-zinc-500">
                                |
                            </span>
                            <Icon Icon={GiTrophyCup} text="Cast" />
                            <span className="text-transparent inline-block w-0.5 h-14 rounded-full bg-zinc-500">
                                |
                            </span>
                            <Icon Icon={GiPlayButton} text="Play" />
                            <span className="text-transparent inline-block w-0.5 h-14 rounded-full bg-zinc-500">
                                |
                            </span>
                            <Icon Icon={GiPhotoCamera} text="Gallery" />
                            <span className="text-transparent inline-block w-0.5 h-14 rounded-full bg-zinc-500">
                                |
                            </span>
                            <Icon Icon={BiSolidQuoteAltLeft} text="Quotes" />
                            <span className="text-transparent inline-block w-0.5 h-14 rounded-full bg-zinc-500">
                                |
                            </span>
                            <Icon Icon={GiInfo} text="facts" />
                        </div>

                        <VideoPlayer src="/frieren-trailer.mp4" />

                    </div>
                </div>
            </div>
        </section>
    )
}
