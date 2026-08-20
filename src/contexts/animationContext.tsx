'use client'
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState
} from "react";

type ContextType = {
    scroll: boolean;
    setScroll: (scroll: boolean) => void;
};

type Props = {
    children: ReactNode[];
};

export const AnimationContext = createContext<ContextType | null>(null);

export const AnimationProvider = ({ children }: Props) => {
const [scroll, setScroll] = useState(false);

useEffect(() => {
    const handleScroll = () => {
        const currentScroll = Math.floor(window.scrollY / 100);

        setScroll(currentScroll % 2 === 1);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
}, []);

    return (
        <AnimationContext.Provider value={{ scroll, setScroll }}>
            {children}
        </AnimationContext.Provider>
    );
};

export const useAnimation = () => {
    const ctx = useContext(AnimationContext)
    if (!ctx) {
        throw new Error("ContextProvider não encontrado");
    }

    return ctx;
}