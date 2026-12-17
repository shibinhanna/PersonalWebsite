
import SkillCard from "./SkillCard";

function Skills() {
  return (
    <section className="skills" id="skills">

      <h1>My Skills</h1>

      <div className="skill-list">

        <SkillCard
          name="HTML"
          description="Website structure"
        />

        <SkillCard
          name="CSS"
          description="Website styling"
        />

        <SkillCard
          name="JavaScript"
          description="Website functionality"
        />

        <SkillCard
          name="React"
          description="Building UI components"
        />

      </div>

    </section>
  );
}

export default Skills;
