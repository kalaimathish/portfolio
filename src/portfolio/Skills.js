import React from "react";

const skills = [
  { name: "HTML", level: 90 },
  { name: "CSS", level: 85 },
  { name: "JavaScript", level: 80 },
  { name: "React", level: 75 },
  { name: "Tailwind CSS", level: 85 },
  { name: "TypeScript", level: 65 },
  { name: "SQL", level: 70 },
  { name: "Git", level: 75 },
];

const Skills = () => {
  return (
    <div className="min-h-screen text-white px-6 py-16">
      
      <h2 className="text-3xl font-bold text-center text-sky-500 mb-10">
        My Skills
      </h2>

      <div className="max-w-3xl mx-auto space-y-6">
        {skills.map((skill, index) => (
          <div key={index}>
            <div className="flex justify-between mb-1">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>

            <div className="w-full bg-gray-600 rounded-full h-3">
              <div
                className="bg-sky-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Skills;