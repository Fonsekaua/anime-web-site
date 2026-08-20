'use client'

import { useEffect, useRef, useState } from "react"
import { AiFillMuted } from "react-icons/ai"
import { FaPlayCircle, FaScrewdriver, FaVolumeMute, FaVolumeUp } from "react-icons/fa"
import { GiMute, GiPauseButton, GiPlayButton } from "react-icons/gi"
import { MdFullscreen, MdFullscreenExit } from "react-icons/md"

type Props = {
    src: string
    poster: string
}

export default function VideoPlayer({ src, poster }: Props) {
    const [play, setPlay] = useState(false)
    const [muted, setMuted] = useState(false)
    const [fullScreen, setFullScreen] = useState(false)
    const [hover, setHover] = useState(false)
    const videoRef = useRef<HTMLVideoElement>(null)
    const handlePlay = () => {
        if (!videoRef.current) return
        if (play) {
            videoRef.current?.play()

        } else {
            videoRef.current?.pause()
        }
    }

    const handleMuted = () => {
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted
            setMuted(videoRef.current.muted)
        }
    }

    useEffect(() => {
        handlePlay()
    }, [play])

    useEffect(() => {
        handleMuted()
    }, [muted])

    return (
        <div className="w-full mt-5 flex flex-col gap-3">
            <h2 className="font-bold">
                Trailer:
            </h2>
            <div
                className={`w-full h-52 relative flex items-center justify-around bg-zinc-900/50 overflow-hidden rounded-sm`}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
            >
                <video
                    ref={videoRef}
                    src={src}
                    loop
                    poster={poster}
                    className={`absolute inset-0 w-full h-full object-cover rounded-sm shadow transition-all ${play ? "blur-none" : "blur-[3px]"
                        }`}
                />

                <div className={`absolute transition-all inset-0 z-10 rounded-sm ${play ? "opacity-0 bg-transparent" : "opacity-100  bg-black/50"}`} />
                <button className={`z-10 w-fit h-fit absolute transition-all left-3 bottom-3 text-white cursor-pointer ${hover ? 'scale-100' : "scale-0"} `} onClick={() => setMuted(!muted)}>
                    {
                        muted ? (
                            <FaVolumeMute size={25} />
                        ) : (
                            <FaVolumeUp size={25} />
                        )
                    }
                </button>

                <button
                    className={`absolute z-10 flex items-center justify-center w-14 h-14 rounded-full transition-all text-sky-600 bg-sky-500/20 cursor-pointer ${hover ? 'scale-100' : "scale-0"}`}
                    onClick={() => setPlay(!play)}
                >
                    {
                        play ? (
                            <GiPauseButton size={45} />
                        ) : (
                            <GiPlayButton size={45} />
                        )
                    }
                </button>
            </div>

        </div>
    )
}