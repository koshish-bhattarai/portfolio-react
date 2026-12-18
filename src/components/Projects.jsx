import { projects } from "../data";
import ProjectCard from "./ProjectCard";

function Projects() {
  return (
    <section id="projects" className="col-span-12 md:col-span-9 scroll-mt-20">
      <h2 className="text-3xl font-bold mb-2">Projects</h2>
      <p className="text-gray-600 mb-8">
        Some things I've built while learning full stack development.
      </p>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
