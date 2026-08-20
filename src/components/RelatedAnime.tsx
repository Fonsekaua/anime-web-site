'use client'
import { useAnimation } from "../contexts/animationContext";
import CardAnime from "./CardAnime";

export default function RelatedAnime() {
    const ctx = useAnimation();
    return (
        <div className="bg-linear-to-tl to-sky-500 from-blue-600 transition-all w-full flex items-center justify-center">
            <section className="container py-10">
                <div className="flex flex-col gap-10">
                    <div className="flex items-center ">
                        <span className="w-full h-1 bg-white "></span>
                        <h1 className="text-4xl font-bold text-white line-clamp-1 w-4xl border-4 rounded-full py-1 flex items-center justify-center">
                            RELATED ANIME
                        </h1>
                        <span className="w-full h-1 bg-white "></span>
                    </div>
                    <div className="flex items-start justify-between">
                        <CardAnime 
                            cover="https://i.pinimg.com/736x/e0/4e/58/e04e589173976ef7d613dc4d28e414c3.jpg" 
                            title="Violet Evergarden" 
                            quantity={5} 
                            years="2018" 
                        />

                        <CardAnime 
                            cover="https://i.pinimg.com/1200x/e4/fc/e8/e4fce87bd09e2adabb3d265996606ab7.jpg" 
                            title="Mushoku Tensei: Jobless Reincarnation" 
                            quantity={3} 
                            years="2019" 
                        />

                        <CardAnime 
                            cover="https://i.pinimg.com/736x/dc/b7/a7/dcb7a7279728937bc4da83b7a4b23575.jpg" 
                            title="Youjo Senki - Saga of Tanya the Evil" 
                            quantity={5} 
                            years="2020" 
                        />

                        <CardAnime 
                            cover="https://i.pinimg.com/1200x/ec/1b/ab/ec1bab587d5dade5df1b3f2c381923d1.jpg" 
                            title="KonoSuba - God's Blessing On This Wonderful World!!" quantity={5} 
                            years="2017" 
                        />

                        <CardAnime 
                            cover="https://i.pinimg.com/736x/8c/b6/9e/8cb69e50a1ad46cedf1864021af27d83.jpg" 
                            title="Re:zero starting life in another world" 
                            quantity={5} 
                            years="2022" 
                        />
                    </div>
                </div>
            </section>
        </div>
    )
}
