// app/page.tsx
import { Navbar } from "./components/layout/navbar/navbar";
import { Hero } from "./components/layout/ui/hero";
import { About } from "./components/layout/ui/about";
import { Services } from './services/service-view';
import { Courses } from "./components/layout/ui/course";
import { Footer } from "./components/layout/ui/footer";
import { OurTeam } from "./components/layout/ui/team-section/team";
import { Contact } from "./components/layout/ui/contact";

// import { bannerUrl } from '@/src/server/admin-store.mjs';
// export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="">
        {/* <Hero videoUrl={bannerUrl()} /> */}
        <Hero videoUrl="/videos/ek-videonologohero1.mp4" />
        <About />
        <Courses />
        <Services />
        <OurTeam />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
