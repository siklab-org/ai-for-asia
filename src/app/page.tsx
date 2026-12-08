import { BackgroundAtmosphere } from "@/components/site/BackgroundAtmosphere";
import { Nav } from "@/components/site/Nav";
import { Hero } from "@/components/site/Hero";
import { SpeakerLogos } from "@/components/site/SpeakerLogos";
import { Program } from "@/components/site/Program";
import { FeaturedMessage } from "@/components/site/FeaturedMessage";
import { Founders } from "@/components/site/Founders";
import { Advisors } from "@/components/site/Advisors";
import { Impact } from "@/components/site/Impact";
import { Partners } from "@/components/site/Partners";
import { Fellows } from "@/components/site/Fellows";
import { FellowStories } from "@/components/site/FellowStories";
import { Future } from "@/components/site/Future";
import { SocialFeed } from "@/components/site/SocialFeed";
import { CTA } from "@/components/site/CTA";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";

export default function Home() {
  return (
    <main className="relative bg-background text-foreground">
      <BackgroundAtmosphere />
      <Nav />
      <Hero />
      <SpeakerLogos />
      <Program />
      <Impact />
      <Partners />
      <FeaturedMessage />
      <Founders />
      <Advisors />
      <Fellows />
      <FellowStories />
      <Future />
      <SocialFeed />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}
