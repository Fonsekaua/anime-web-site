import { CgShare } from "react-icons/cg";
import { IoBookmarkOutline } from "react-icons/io5";
import TitleAndText from "./TitleAndText";
import Titles from "./Titles";
import Stars from "./Stars";
import InfoText from "./InfoText";
import Icon from "./Icon";

import { GiClapperboard, GiInfo, GiPerson, GiPhotoCamera, GiPlayButton } from "react-icons/gi";
import { BiSolidQuoteAltLeft } from "react-icons/bi";
import VideoPlayer from "./VideoPlayer";
import Image from "next/image";

export default function AnimeInfo() {
    return (
        <section className="w-full bg-white flex items-center justify-center text-mist-900">
            <div className="container py-5 flex flex-col gap-2 pb-8">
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

                <div className=" flex items-center justify-between border-b-2 border-b-zinc-300 pb-10 mb-10">
                    <div className="flex flex-col gap-2">
                        <Titles titles={['Adventure', 'drama', 'fantasy']} />
                        <div className="flex items-center gap-3 py-0.5">
                             <Stars quantity={5} size={20} />
                        </div>
                    </div>
                    <TitleAndText items={[{ title: "Rating", text: "pg" }, { title: "running time", text: '28 mins' }, { title: 'budget', text: '$15,000,000' }, { title: 'release date', text: '29 september 2023' }]} />
                </div>
                <div className="flex items-start justify-between h-fit gap-5">
                    <div className="flex items-center gap-5">
                        <div className="relative w-72 rounded-md overflow-hidden h-96">
                            <Image
                                fill
                                src="/Frieren-Beyond-Journeys-End-anime-visual-2-1.jpeg"
                                alt="Frieren"
                                priority
                                className="object-cover"
                            />
                        </div>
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
                            <Icon Icon={GiPerson} text="Cast" />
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

                        <VideoPlayer src="/frieren-trailer.mp4" poster={"https://i.pinimg.com/1200x/97/a2/5b/97a25b55bf0acf4515a6914dcf5f3235.jpg"} />

                    </div>
                </div>
            </div>
        </section>
    )
}
