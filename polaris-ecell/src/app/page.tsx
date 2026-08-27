import { Marquee } from "@/components/marquee";
import { HomeEvents } from "@/components/home/events-teaser";
import { HomeHero } from "@/components/home/hero";
import { HomeInitiatives } from "@/components/home/initiatives";
import { HomeJoinCta } from "@/components/home/join-cta";
import { HomeJourney } from "@/components/home/journey";
import { HomeManifesto } from "@/components/home/manifesto";
import { HomeSignal } from "@/components/home/signal";
import { HomeStartups } from "@/components/home/startups";
import { HomeStats } from "@/components/home/stats";
import { HomeTeam } from "@/components/home/team";
import { WebGLStage } from "@/components/webgl-stage";
import { marqueeWords } from "@/lib/data";

export default function Home() {
  return (
    <>
      <WebGLStage />
      <div className="relative z-10">
      <HomeHero />
      <Marquee items={marqueeWords} />
      <HomeStats />
      <HomeManifesto />
      <HomeSignal />
      <HomeJourney />
      <HomeInitiatives />
      <HomeStartups />
      <Marquee
        items={[
          "BREAK THROUGH CONSTANTS",
          "YEAR ONE",
          "SHIP IT",
          "BANGALORE",
        ]}
        reverse
      />
      <HomeEvents />
      <HomeTeam />
      <HomeJoinCta />
      </div>
    </>
  );
}
