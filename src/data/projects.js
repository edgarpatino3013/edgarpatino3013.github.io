// Projects shown in the Projects section. `featured: true` projects render
// first. `image` is a path under /public (e.g. /projects/foo.png) or leave it
// null to show a generated gradient placeholder.
//
// TODO: add live/GitHub links where available, and drop screenshots in
// /public/projects/ to replace the gradient placeholders.
export const projects = [
  {
    id: 'parkmate',
    title: 'ParkMate',
    description:
      'A full-stack app to search, compare, and manage U.S. National Parks. Client–server architecture with authenticated users accessing the National Park Service API through RESTful endpoints, backed by a layered controller/service/repository design and Jest-tested frontend.',
    tech: ['React', 'Spring Boot', 'MySQL', 'Jest', 'Docker', 'NPS API'],
    image: null,
    links: {
      live: '', // TODO: add live demo URL if hosted
      github: '', // TODO: add GitHub repo URL
    },
    featured: true,
  },
  {
    id: 'prevworks',
    title: 'PrevWORKS — AI Injury Triage',
    description:
      'Capstone dual-portal platform with an AI chatbot (Google Gemini + Flask) that classifies queries, retrieves case details, recommends nearby medical services, and geolocates addresses — paired with an employer dashboard featuring 5+ real-time analytics views.',
    tech: ['Google Gemini', 'Flask', 'Python', 'React'],
    image: null,
    links: {
      live: '',
      github: '', // TODO: add GitHub repo URL if public
    },
    featured: true,
  },
];
