import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiHtml5,
  SiCss3,
  SiReact,
  SiTailwindcss,
  SiReacttable,
  SiReactquery,
  SiGraphql,
  SiFramer,
  SiBootstrap,
  SiNodedotjs,
  SiExpress,
  SiDjango,
  SiOpenapiinitiative,
  SiElectron,
  SiQt,
  SiGitforwindows,
  SiMongodb,
  SiMysql,
  SiGooglecloud,
  SiJest,
  SiSentry,
  SiGit,
  SiGithub,
} from "react-icons/si";
import Reveal from "./Reveal";
import { VscVscode, VscDatabase } from "react-icons/vsc";

const skills = [
  {
    category: "Languages",
    technologies: [
      { name: "JavaScript", icon: <SiJavascript className="text-yellow-400" /> },
      { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> },
      { name: "Python", icon: <SiPython className="text-yellow-300" /> },
      { name: "C++", icon: <SiCplusplus className="text-blue-700" /> },
      { name: "HTML", icon: <SiHtml5 className="text-orange-500" /> },
      { name: "CSS", icon: <SiCss3 className="text-blue-500" /> },
    ],
  },
  {
    category: "Frontend",
    technologies: [
      { name: "React.js", icon: <SiReact className="text-cyan-400" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-400" /> },
      { name: "TanStack Table", icon: <SiReacttable className="text-blue-400" /> },
      { name: "React Query", icon: <SiReactquery className="text-red-400" /> },
      { name: "GraphQL", icon: <SiGraphql className="text-pink-500" /> },
      { name: "Framer Motion", icon: <SiFramer className="text-white" /> },
      { name: "Bootstrap", icon: <SiBootstrap className="text-purple-500" /> },
    ],
  },
  {
    category: "Backend & Desktop",
    technologies: [
      { name: "Node.js", icon: <SiNodedotjs className="text-green-500" /> },
      { name: "Express.js", icon: <SiExpress className="text-white text-xl" /> },
      { name: "Django", icon: <SiDjango className="text-green-500" /> },
      { name: "REST APIs", icon: <SiOpenapiinitiative className="text-green-400" /> },
      { name: "Electron", icon: <SiElectron className="text-cyan-300" /> },
      { name: "PyQt5", icon: <SiQt className="text-green-400" /> },
      { name: "Windows Services", icon: <SiGitforwindows className="text-blue-400" /> },
      { name: "PyInstaller", icon: <SiPython className="text-yellow-300" /> },
    ],
  },
  {
    category: "Data, Cloud & Tools",
    technologies: [
      { name: "MongoDB", icon: <SiMongodb className="text-green-500" /> },
      { name: "MySQL", icon: <SiMysql className="text-blue-400" /> },
      { name: "Google Cloud Storage", icon: <SiGooglecloud className="text-blue-400" /> },
      { name: "Jest", icon: <SiJest className="text-red-400" /> },
      { name: "Sentry", icon: <SiSentry className="text-purple-400" /> },
      { name: "Git", icon: <SiGit className="text-orange-500" /> },
      { name: "GitHub", icon: <SiGithub className="text-white" /> },
      { name: "VS Code", icon: <VscVscode className="text-blue-500" /> },
      { name: "DICOM / pydicom / DCMTK", icon: <VscDatabase className="text-purple-400" /> },
    ],
  },
];

const Skills = () => {
  return (
    <div className="max-w-[900px] mx-auto flex flex-col justify-center px-4 text-gray-200 pb-8">
      <Reveal>
        <h2 className="text-3xl font-bold mb-4 text-center">Skills</h2>
        <p className="text-center mb-8">
          Technologies I use to build web, desktop, and cloud applications. Explore{" "}
          <a
            href="https://github.com/Devanshu-Augusty"
            className="underline"
            target="_blank"
          >
            there
          </a>
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.category}
              className="border border-purple-900 p-6 rounded-lg bg-purple-900/20 shadow-lg"
            >
              <h3 className="text-xl font-bold mb-4 text-center">
                {skill.category}
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {skill.technologies.map((tech) => (
                  <div key={tech.name} className="flex items-center space-x-2">
                    {tech.icon && (
                      <span className="text-2xl shrink-0">{tech.icon}</span>
                    )}
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </div>
  );
};

export default Skills;
