import Tag from "./Tag";

function ProjectCard({ title, icon, color, description, tags, github, demo }) {
  return (
    <article className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col hover:shadow-lg hover:-translate-y-1 transition">
      <div
        className={`h-40 ${color} flex items-center justify-center text-5xl`}
      >
        {icon}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag) => (
            <Tag key={tag} text={tag} />
          ))}
        </div>

        <div className="mt-auto flex gap-4">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 font-semibold hover:underline"
            >
              Live demo
            </a>
          )}
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 font-semibold hover:underline"
          >
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
