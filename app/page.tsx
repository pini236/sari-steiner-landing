import { Hero, HouseAnimation, About, Process, Projects, Marquee, Services, Contact } from '@/components/sections';
import { LightPullIntro } from '@/components/intro/LightPullIntro';

export default function Home() {
  return (
    <>
      <LightPullIntro />
      <main>
        <Hero />
        <HouseAnimation />
        <About />
        <Process />
        <Projects />
        <Marquee />
        <Services />
        <Contact />
      </main>
    </>
  );
}
