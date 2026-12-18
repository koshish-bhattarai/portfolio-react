import { skills } from "../data";
import Tag from "./Tag";

function Skills() {
  return (
    <aside
      id="skills"
      className="col-span-12 md:col-span-3 md:sticky md:top-24 self-start scroll-mt-20"
    >
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-bold mb-4">Skills</h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <Tag key={skill} text={skill} variant="skill" />
          ))}
        </div>
      </div>
    </aside>
  );
}

export default Skills;
