
import AnimeInfo from "@/src/components/AnimeInfo";
import Banner from "@/src/components/Banner";
import Footer from "@/src/components/Footer";
import Quote from "@/src/components/Quote";
import RelatedAnime from "@/src/components/RelatedAnime";
import { AnimationProvider } from "@/src/contexts/animationContext";


export default function Home() {

  return (
    <AnimationProvider>
      <Banner />
      <AnimeInfo />
      <Quote quote="Time flows, people change, But beatiful memories will alst forever" author="Frieren" />
      <RelatedAnime />
      <Footer />
    </AnimationProvider>
  );
}
