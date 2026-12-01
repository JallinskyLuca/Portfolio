import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TechStack from "@/components/TechStack";
import AIProfile from "@/components/AIProfile";
import Projects from "@/components/Projects";
// import GitHubStats from "@/components/GitHubStats";
import Timeline from "@/components/Timeline";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import CursorGlow from "@/components/CursorGlow";
import WorkProcess from "@/components/WorkProcess";

export default function Home() {
  return (
    <>
      <CursorGlow />
      <ScrollProgress />
      <Navbar />
      <a className="skip-link" href="#main-content">Saltar al contenido / Skip to content</a>
      <main id="main-content">
        <Hero />
        <Projects />
        <AIProfile />
        <TechStack />
        <WorkProcess />
        {/* <GitHubStats /> */}
        <Timeline />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
