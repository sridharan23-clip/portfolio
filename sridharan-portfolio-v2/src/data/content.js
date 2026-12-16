// ============================================================
//  ALL PORTFOLIO CONTENT LIVES HERE. Edit this file to update the site.
//  Everything below comes from Sridharan's resume.
// ============================================================

export const profile = {
  name: "Sridharan S",
  role: "Computer Science Student | Aspiring Software Developer",
  location: "Salem, Tamil Nadu, India",
  email: "sridharan232323@gmail.com",
  phone: "+91 8667784385",
  phoneHref: "tel:+918667784385",
  linkedin: "https://www.linkedin.com/in/sridharan",
  github: "https://github.com/sridharans",
  // Put your photo at public/profile.jpg, then set this to "/profile.jpg"
  profileImage: null,
  resumeFile: "/resume.pdf", // replace public/resume.pdf with your real resume
  intro:
    "I'm a Computer Science and Engineering student who enjoys building efficient, user-friendly applications. I'm looking for software developer internships and campus placements.",
  summary:
    "A motivated Computer Science and Engineering (CSE) student with a diploma background in Computer Engineering, seeking opportunities to apply my knowledge in software development, web technologies, and databases. I am a quick learner, problem solver, and team player with a strong interest in building efficient and user-friendly applications.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const education = [
  {
    degree: "B.E. Computer Science and Engineering",
    school: "KPR Institute of Engineering and Technology, Coimbatore",
    period: "2025 – 2028",
    scoreLabel: "CGPA",
    score: "7.47",
  },
  {
    degree: "Diploma in Computer Engineering",
    school: "Thiagarajar Polytechnic College, Salem",
    period: "2023 – 2025",
    scoreLabel: "Diploma",
    score: "84.7%",
  },
];

// `icon` must be mapped in components/Skills.jsx
// `marquee: false` keeps a group out of the scrolling strip in the hero
export const skillGroups = [
  { title: "Programming Languages", icon: "Code2", items: ["Java", "Python", "C"] },
  { title: "Web Technologies", icon: "Globe", items: ["HTML", "CSS", "JavaScript"] },
  {
    title: "Frameworks & Libraries",
    icon: "Layers",
    note: "Used in my internships and projects",
    items: ["Bootstrap", "Flutter", "Dart", "Node.js", "Express.js", "Flask", "OpenCV", "Leaflet"],
  },
  { title: "Database", icon: "Database", items: ["MongoDB", "MySQL"] },
  { title: "Cloud & DevOps", icon: "Server", items: ["AWS (EC2, IAM)", "Docker"] },
  {
    title: "Core Concepts",
    icon: "Cpu",
    items: ["Data Structures & Algorithms", "OOP", "DBMS"],
  },
  {
    title: "Tools",
    icon: "Wrench",
    items: ["Git", "GitHub", "VS Code", "Power BI", "Jupyter Notebook", "Figma"],
  },
  {
    title: "Soft Skills",
    icon: "Users",
    marquee: false,
    items: ["Problem Solving", "Communication", "Team Collaboration", "Time Management"],
  },
];

export const experience = [
  {
    role: "Web Developer Intern",
    company: "IQ Solutions Pvt Ltd",
    location: "Coimbatore",
    period: "Dec 2025 – Jan 2026",
    points: [
      "Enhanced a responsive web application using HTML, CSS, JavaScript and Bootstrap.",
      "Executed functional testing to ensure a seamless user experience.",
    ],
  },
  {
    role: "Mobile App Developer Intern",
    company: "Yelkom Technologies",
    location: "Coimbatore",
    period: "Jun 2026",
    points: [
      "Built a cross-platform Expense Tracker mobile application using Flutter and Dart.",
      "Improved responsive UI, implemented CRUD operations, and optimized application performance through testing and debugging.",
    ],
  },
];

export const projects = [
  {
    title: "Bus Monitoring System",
    tag: "KPRB",
    type: "Team project",
    tech: ["Node.js", "Express.js", "MongoDB", "Leaflet"],
    points: [
      "Web app to track college buses in real time, showing students and staff where their bus is and when it will arrive.",
      "Separate login portals for students/staff and drivers, with login restricted to college Google accounts.",
    ],
    // TODO: replace null with the real repository URL, e.g. "https://github.com/sridharans/your-repo"
    repoUrl: null,
  },
  {
    title: "Campus Monitoring System",
    tag: "Fixit KPR",
    type: "Team project",
    tech: ["Python", "Flask", "OpenCV", "MySQL"],
    points: [
      "Admin web portal for monitoring campus activity, with login for college administrators.",
      "Entry and exit records stored in MySQL, with alerts to admins when unauthorised access is detected.",
    ],
    // TODO: replace null with the real repository URL
    repoUrl: null,
  },
];

export const certifications = [
  { title: "Introduction to Networks", issuer: "Cisco NetAcad" },
  { title: "Introduction to Industry 4.0 and IoT", issuer: "NPTEL (Elite)" },
  { title: "AWS Cloud Practitioner Essentials", issuer: "AWS" },
  { title: "Java (Basics)", issuer: "CodeChef" },
];
