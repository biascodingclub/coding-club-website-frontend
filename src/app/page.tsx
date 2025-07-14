import CodingClubHero from "@/app/components/Hero";
import Header from "./components/Header";
import Belowhero from "./components/BelowHero";
import WhyJoinUs from "./WhyJoinUs";
import ScrollSection from "./Scroll";
import CodingClubGallery from "./components/Gallery";
import About from "./components/About";
import Footer from "./components/Footer";
import UpcomingEvents from "./components/UpcomingEvents";
import UpcomingProjects from "./components/Upcoming";
import ClubStats from "./components/Stats";
export default function Home() {
  return (
    <main>
      <Header/>
      <CodingClubHero />
      <Belowhero />
      <About  />
      <WhyJoinUs />
      <ScrollSection />
      <CodingClubGallery />
      <ClubStats />
      <UpcomingEvents />
      <UpcomingProjects />
      <Footer />
 
     
      
    </main>
  );
}