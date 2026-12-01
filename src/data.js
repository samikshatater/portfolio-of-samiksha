// ==============================================
//  ALL YOUR CONTENT LIVES HERE.
//  Edit this file to update the website.
//  You don't need to touch the components.
// ==============================================

export const profile = {
  name: "Samiksha Tater",
  role: "Web developer and B.Tech CSE (AI) student",
  intro:
    "I build web apps that people can actually use together, like an online chess game you can play with a friend in real time.",
  email: "tatersamiksha8@gmail.com",
  github: "https://github.com/samikshatater",
  linkedin: "https://www.linkedin.com/in/samiksha-tater-766b0136b",
  leetcode: "https://leetcode.com/u/samiksha1908/",
  resume: "/resume.pdf", // put your resume PDF in the /public folder with this name
  location: "Jaipur, Rajasthan",
};

export const about = [
  "I build full-stack web apps with React and Node.js, and I write Python and C++ for problem-solving. Right now I'm deep into DSA, with 50+ LeetCode problems solved and counting. "  ,
  "Outside code, I play chess, paint, and travel whenever I can. Chess is what led to my first full-stack project, and debate taught me to explain my work clearly.",
];

// Add new projects to this list. The first one is shown as the featured project.
export const projects = [
  {
    title: "Chess Online",
    summary:
      "A multiplayer chess game. Create a room, send the link to a friend, and play live from any device.",
    points: [
      "Moves sync instantly between players over WebSockets (Socket.io)",
      "The server checks every move with chess.js, so players can't cheat",
      "Check and checkmate detection, pawn promotion, move history and chat",
      "Works on phones, with an offline mode for two players on one device",
    ],
    tech: ["React", "Node.js", "Express", "Socket.io", "chess.js"],
    live: "https://online-chess-clone-app.vercel.app",
    code: "https://github.com/samikshatater/online-chess-clone-app",
  },
];

export const skills = [
  { group: "Languages", items: ["JavaScript", "HTML5", "CSS3", "cpp", "python"] },
  { group: "Frameworks", items: ["React", "Node.js", "Express", "Socket.io"] },
  { group: "Tools", items: ["Git", "GitHub", "VS Code", "Vite", "Vercel", "Render"] },
  { group: "Beyond code", items: ["Public speaking", "Debate", "Marketing & sales"] },
];

// Oldest first. This is shown as a timeline.
export const journey = [
  { year: "2023", title: "Class 10, CBSE", detail: "89.2%, school topper" },
  { year: "2025", title: "Class 12, CBSE", detail: "86.6%, school topper" },
  {
    year: "2025",
    title: "B.Tech, Computer Science & AI",
    detail: "JECRC Foundation, Jaipur. Expected 2029",
  },
];

export const achievements = [
  { title: "Smart India Hackathon", detail: "runner up in the national hackathon run by the Government of India" },
  { title: "Zero Hour Summit", detail: "3rd place in Debate competition " },
  { title: "JTechTrix", detail: "under top 10 in Science and technology model competition " },
  { title: "The Complete Web Development Bootcamp", detail: "Udemy course by Angela Yu: HTML, CSS, JavaScript and full-stack basics" },
];
