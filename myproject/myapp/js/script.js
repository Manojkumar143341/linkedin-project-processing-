// Dummy profiles
const profiles = {
  student: {
    name: "Manoj Kumar",
    headline: "Information Technology Student • MERN & Flutter",
    userType: "Student",
    about: "Passionate IT student focused on web and mobile apps...",
    skills: ["React", "Node.js", "MongoDB", "Flutter"],
    experience: [],
    education: [
      { degree: "B.Tech IT", institute: "CIET", period: "2022 - Present" }
    ],
    projects: ["MERN Video Platform", "Typing Game"],
    hiring: [],
    portfolio: []
  },
  professional: {
    name: "Priya Sharma",
    headline: "Full Stack Developer at ABC Corp",
    userType: "Professional",
    about: "Building scalable web apps with MERN stack.",
    skills: ["JavaScript", "React", "Node.js", "AWS"],
    experience: [
      { title: "Software Engineer", company: "ABC Corp", period: "2020 - Present" }
    ],
    education: [
      { degree: "B.Sc Computer Science", institute: "XYZ University", period: "2016 - 2020" }
    ],
    projects: ["E-commerce Platform", "HR Management System"],
    hiring: [],
    portfolio: []
  },
  recruiter: {
    name: "Ravi Kumar",
    headline: "Talent Acquisition Manager • Tech Recruiter",
    userType: "Recruiter",
    about: "Helping companies find top tech talent.",
    skills: ["Recruitment", "HR Management", "Networking"],
    experience: [
      { title: "HR Manager", company: "RecruitNow", period: "2018 - Present" }
    ],
    education: [],
    projects: [],
    hiring: ["Hiring: MERN Stack Developer", "Hiring: UI/UX Designer"],
    portfolio: []
  }
};

// Function to load profile
function loadProfile(type) {
  const profile = profiles[type];

  document.getElementById("name").textContent = profile.name;
  document.getElementById("headline").textContent = profile.headline;
  document.getElementById("about").textContent = profile.about;

  renderList("education-list", profile.education.map(e => `${e.degree} - ${e.institute} (${e.period})`));
  renderList("experience-list", profile.experience.map(e => `${e.title} at ${e.company} (${e.period})`));
  renderList("projects-list", profile.projects);
  renderList("skills-list", profile.skills);
  renderList("hiring-list", profile.hiring);
  renderList("portfolio-list", profile.portfolio);

  // Show/Hide sections based on user type
  document.getElementById("education-section").style.display = profile.education.length ? "block" : "none";
  document.getElementById("experience-section").style.display = profile.experience.length ? "block" : "none";
  document.getElementById("projects-section").style.display = profile.projects.length ? "block" : "none";
  document.getElementById("skills-section").style.display = profile.skills.length ? "block" : "none";
  document.getElementById("hiring-section").style.display = profile.hiring.length ? "block" : "none";
  document.getElementById("portfolio-section").style.display = profile.portfolio.length ? "block" : "none";
}

// Helper to render lists
function renderList(id, items) {
  const list = document.getElementById(id);
  list.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

// Load student by default
loadProfile("student");
