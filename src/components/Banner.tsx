'use client'
import Image from "next/image";
import { useEffect, useState } from "react";
import { FaDiscord, FaHamburger, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxHamburgerMenu } from "react-icons/rx";

export default function Banner() {
    const [animation, setAnimation] = useState(false)
    useEffect(() => {
        const setEffect = () => {
            setAnimation(true)
        }
        setEffect()
    }, [])
    return (
        <section className="py-80 w-full relative flex items-center justify-center bg-transparent">
            <div className="z-20 absolute w-full h-full  py-10 container">
                <nav className="w-full flex items-center justify-center relative *:duration-1000 *:transition-all">
                    <RxHamburgerMenu
                        size={40}
                        className={`absolute opacity-10 transition-all ${animation
                            ? "translate-x-0 opacity-100 left-0"
                            : "translate-x-[-50rem]"
                            }`}
                    />
                    <h2 className={`flex items-center text-3xl uppercase absolute font-medium tracking-[0.4rem] ${animation ? "translate-y-0" : "-translate-y-[10rem]"}`} >
                        souso <span className="inline-block w-6 h-6 bg-white mr-2"></span> frieren
                    </h2>
                    <div className={`flex items-center gap-2 absolute ${animation ? "right-0 translate-x-0 opacity-100" : "translate-x-96 opacity-10"}`}>
                        <FaTwitter size={30} />
                        <FaInstagram size={30} />
                        <FaDiscord size={30} />
                        <FaYoutube size={30} />
                    </div>
                </nav>
                <Image
                    className="w-xl absolute z-10 bottom-0 duration-1000 transition-all right-0 translate-x-16"
                    src="/frieren-avatar-banner.png"
                    alt=""
                    width={500}
                    height={500}
                />
            </div>
            <div className="absolute top-0 left-0 w-full h-full">
                <Image
                    className="absolute inset-0 object-cover"
                    src="/banner-frieren.png"
                    alt="Banner da imagem"
                    fill
                />
            </div>

        </section>
    )
}
