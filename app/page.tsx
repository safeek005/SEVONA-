import { OpeningExperience } from "@/components/opening/OpeningExperience";
import { CapabilitiesTeaser } from "@/components/capabilities/CapabilitiesTeaser";
import { FeaturedProjects } from "@/components/work/FeaturedProjects";
import { ProcessTeaser } from "@/components/process/ProcessTeaser";
import { ContactTeaser } from "@/components/partnership/ContactTeaser";
import { getHeroContent, getFeaturedProjects, getCapabilities, getProcessSteps } from "@/lib/content";

export default async function Home() {
  const [heroContent, featuredProjects, capabilities, processSteps] = await Promise.all([
    getHeroContent(),
    getFeaturedProjects(),
    getCapabilities(),
    getProcessSteps(),
  ]);

  return (
    <main>
      <OpeningExperience heroContent={heroContent} />
      <CapabilitiesTeaser chapters={capabilities} />
      <FeaturedProjects projects={featuredProjects} />
      <ProcessTeaser steps={processSteps} />
      <ContactTeaser />
    </main>
  );
}
