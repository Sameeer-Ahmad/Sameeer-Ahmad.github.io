import projects from "../../data/projects";
import Section from "../Section";
import ProjectCard from "./ProjectCard";

const Projects = () => (
  <Section id="projects" title="Projects">
    <div className="mt-7 grid auto-rows-[1fr] gap-4 lg:mt-12 lg:gap-6.5">
      {projects.map((project) => (
        <ProjectCard key={project.name} project={project} />
      ))}
    </div>
  </Section>
);

export default Projects;
