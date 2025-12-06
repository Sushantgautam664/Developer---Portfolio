import ContactSection from "@/components/ContactSection";
import HereSection from "@/components/HereSection";
import ProjectsSection from "@/components/ProjectsSection";
import OrbitAnimation from "@/components/OrbitAnimation";
import TechStack from "@/components/TechStack";
import WorkExperience from "@/components/WorkExperience";
import ChatPop from "@/components/ChatPop";

export default function Page() {
  return (
    <>
      <ChatPop />
      <main className="max-w-7xl mx-auto px-6 lg:px-8">
        <HereSection />
        <WorkExperience />
        <TechStack />
        <OrbitAnimation />
        <ProjectsSection />
        <ContactSection />
      </main>
    </>
  );
}
