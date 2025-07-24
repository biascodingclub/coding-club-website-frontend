import CodingClubHero from "./components/Hero";
import Header from "./components/Header";
import Belowhero from "./components/BelowHero";
import WhyJoinUs from "./WhyJoinUs";
import ScrollSection from "./Scroll";
import CodingClubGallery from "./components/Gallery";
import About from "./components/About";
import Footer from "./components/Footer";
import UpcomingEvents from "./components/UpcomingEvents";
import PastEvents from "./components/PastEvents";
import UpcomingProjects from "./components/Upcoming";
import ClubStats from "./components/Stats";

export default function Home() {
  return (
    <>
      <Header /> 

      <main className="scroll-smooth">
        <section id="home" className="scroll-mt-24">
          <CodingClubHero />
        </section>

        <section id="about" className="scroll-mt-24">
          <Belowhero />
          <About />
        </section>

        <section id="whyjoin" className="scroll-mt-24">
          <WhyJoinUs />
        </section>

        <section id="scrollsection" className="scroll-mt-24">
          <ScrollSection />
        </section>

        <section id="gallery" className="scroll-mt-24">
          <CodingClubGallery />
        </section>

        <section id="stats" className="scroll-mt-24">
          <ClubStats />
        </section>

        <section id="events" className="scroll-mt-24">
          <UpcomingEvents />
          <PastEvents />
        </section>

        <section id="projects" className="scroll-mt-24">
          <UpcomingProjects />
        </section>

        <Footer />
      </main>
    </>
  );
}
