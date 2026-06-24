// Resolves a stable skill key (from src/data/skills.js) to a react-icons icon.
// Importing per-icon keeps tree-shaking effective. Verified against
// react-icons@5.6.0.
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiCplusplus,
  SiYaml,
  SiHtml5,
  SiCss,
  SiReact,
  SiTailwindcss,
  SiVite,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiSpringboot,
  SiJest,
  SiTestinglibrary,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiFirebase,
  SiGooglebigquery,
  SiGooglecloud,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiTerraform,
  SiFigma,
  SiJira,
  SiPostman,
  SiClaude,
  SiWarp,
  SiXcode,
} from 'react-icons/si';
import { FaAws, FaJava, FaDatabase, FaChartBar, FaCode } from 'react-icons/fa';
import { TbBrandCSharp, TbBrandVisualStudio } from 'react-icons/tb';

const ICONS = {
  // Languages
  javascript: SiJavascript,
  typescript: SiTypescript,
  python: SiPython,
  java: FaJava,
  cpp: SiCplusplus,
  csharp: TbBrandCSharp,
  sql: FaDatabase,
  yaml: SiYaml,
  html5: SiHtml5,
  css3: SiCss,
  // Frameworks & libraries
  react: SiReact,
  tailwind: SiTailwindcss,
  vite: SiVite,
  redux: SiRedux,
  node: SiNodedotjs,
  express: SiExpress,
  springboot: SiSpringboot,
  jest: SiJest,
  rtl: SiTestinglibrary,
  // Cloud & data
  postgres: SiPostgresql,
  mongodb: SiMongodb,
  mysql: SiMysql,
  sqlserver: FaDatabase,
  firebase: SiFirebase,
  bigquery: SiGooglebigquery,
  aws: FaAws,
  gcp: SiGooglecloud,
  // Developer tools
  docker: SiDocker,
  git: SiGit,
  githubactions: SiGithubactions,
  terraform: SiTerraform,
  figma: SiFigma,
  jira: SiJira,
  postman: SiPostman,
  claudecode: SiClaude,
  tableau: FaChartBar,
  visualstudio: TbBrandVisualStudio,
  warp: SiWarp,
  xcode: SiXcode,
};

const TechIcon = ({ name, ...props }) => {
  const Icon = ICONS[name] || FaCode;
  return <Icon aria-hidden="true" {...props} />;
};

export default TechIcon;
