import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { ProjectArchive } from "@/components/sections/project-archive";
import { ExperienceDossier } from "@/components/sections/experience-dossier";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Projects index="02" />
      <ProjectArchive index="03" />
      <ExperienceDossier index="04" />
      <Skills index="05" />
      <Contact index="06" />
    </>
  );
}
