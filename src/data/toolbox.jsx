import {
  FaHtml5,
  FaCss3Alt,
  FaFileExcel,
  FaJava,
  FaProjectDiagram,
  FaCubes,
  FaDatabase,
  FaMicrochip,
  FaNetworkWired,
} from "react-icons/fa";
import {
  SiReact,
  SiRedux,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiEjs,
  SiMongodb,
  SiMysql,
  SiPython,
  SiCplusplus,
  SiPandas,
  SiNumpy,
  SiJupyter,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiJquery,
  SiPhp,
} from "react-icons/si";
// No Icon? Give a short label instead. It shows in the same tile style.
export const toolbox = [
  {
    category: "Frontend",
    skills: [
      { name: "HTML", Icon: FaHtml5, color: "#E34F26" },
      { name: "CSS", Icon: FaCss3Alt, color: "#1572B6" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Redux", Icon: SiRedux, color: "#764ABC" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#38BDF8" },
    ],
  },
  {
    category: "Backend & Databases",
    skills: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", Icon: SiExpress, color: "currentColor" },
      { name: "REST APIs", short: "API", color: "#0EA5E9" },
      { name: "EJS", Icon: SiEjs, color: "#B4CA65" },
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    category: "Languages",
    skills: [
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "C++", Icon: SiCplusplus, color: "#00599C" },
      { name: "Java", Icon: FaJava, color: "#EA2D2E" },
    ],
  },
  {
    category: "CS Fundamentals",
    skills: [
      { name: "Data Structures & Algorithms", Icon: FaProjectDiagram, color: "#3B82F6" },
      { name: "OOP", Icon: FaCubes, color: "#3B82F6" },
      { name: "DBMS", Icon: FaDatabase, color: "#3B82F6" },
      { name: "Operating Systems", Icon: FaMicrochip, color: "#3B82F6" },
      { name: "Computer Networks", Icon: FaNetworkWired, color: "#3B82F6" },
    ],
  },
  {
    category: "Data Analytics",
    skills: [
      { name: "Pandas", Icon: SiPandas, color: "#E70488" },
      { name: "NumPy", Icon: SiNumpy, color: "#4DABCF" },
      { name: "Matplotlib", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg", short: "Mpl", color: "#11557C" },
      { name: "Seaborn", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/seaborn/seaborn-original.svg", short: "Sns", color: "#4C9BD6" },
      { name: "Jupyter", Icon: SiJupyter, color: "#F37626" },
      { name: "Excel", Icon: FaFileExcel, color: "#217346" },
    ],
  },
  {
    category: "Tools & Deployment",
    skills: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "currentColor" },
      { name: "VS Code", img: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg", short: "VS", color: "#007ACC" },
      { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
      { name: "Vercel", Icon: SiVercel, color: "currentColor" },
      { name: "Render", img: "https://cdn.simpleicons.org/render/46E3B7", short: "R", color: "#46E3B7" },
    ],
  },
  {
    category: "Also familiar with",
    skills: [
      { name: "jQuery", Icon: SiJquery, color: "#0769AD" },
      { name: "PHP", Icon: SiPhp, color: "#777BB4" },
    ],
  },
];