const developers = [
  {
    id: 1,
    name: "Amara Johnson",
    track: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    projects: { completed: 8, ongoing: 2 },
    isAvailable: true,
    mentor: { name: "Sarah Chen", specialty: "React" },
  },
  {
    id: 2,
    name: "Chidi Okafor",
    track: "Backend",
    skills: ["Python", "Django", "SQL"],
    projects: { completed: 5, ongoing: 3 },
    isAvailable: false,
    mentor: { name: "James Udo", specialty: "System Design" },
  },
  {
    id: 3,
    name: "Fatima Hassan",
    track: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "Vue", "TypeScript"],
    projects: { completed: 10, ongoing: 1 },
    isAvailable: true,
    mentor: null,
  },
  {
    id: 4,
    name: "Emeka Nwosu",
    track: "Mobile",
    skills: ["Dart", "Flutter"],
    projects: { completed: 3, ongoing: 1 },
    isAvailable: true,
    mentor: { name: "Femi Adeyemi", specialty: "Mobile Architecture" },
  },
  {
    id: 5,
    name: "Zara Ahmed",
    track: "Backend",
    skills: ["Node.js", "Express", "MongoDB", "GraphQL"],
    projects: { completed: 7, ongoing: 2 },
    isAvailable: true,
    mentor: null,
  },
  {
    id: 6,
    name: "Grace Eze",
    track: "Frontend",
    skills: [],
    projects: { completed: 0, ongoing: 0 },
    isAvailable: false,
    mentor: { name: "Sarah Chen", specialty: "React" },
  },
];

// Step 1: Profile Cards

const buildProfileCard = (developer) => {
  const {
    name: userName,
    track,
    skills,
    projects,
    isAvailable,
    mentor,
  } = developer;
  const availability = isAvailable ? "Available" : "Not Available";
  const mentorName = mentor?.name ?? "No mentor assigned";
  const skillList =
    skills.length > 0
      ? `is proficient in ${skills.join(", ")}`
      : "has no skills listed yet";
  console.log(
    `${userName} is a ${track} developer, and is ${availability}, has ${mentorName} and ${skillList}`
  );
};

developers.map(buildProfileCard);

// Step 2: Unique Skills
console.log("==========UNIQUE SKILL==========");
const allSkills = developers.flatMap((developer) => developer.skills);
const uniqueSkills = [...new Set(allSkills)].sort();
console.log(uniqueSkills);

// Step 3: Summary
console.log("==========SUMMARY==========");
const allTracks = developers.flatMap((developer) => developer.track);
const uniqueTracks = [...new Set(allTracks)];
console.log(allTracks);
console.log(uniqueTracks);

// Total number of developers
console.log(`Total developers: ${developers.length}`);

// Completed projects
const completedProjects = developers.filter(
  (developer) => developer.projects.completed > 0
);
console.log(`Developers with completed project: ${completedProjects.length}`);

// Number of available developer in each track
uniqueTracks.forEach((track) => {
  const availableDevs = developers.filter(
    (developer) => developer.track === track && developer.isAvailable
  );
  console.log(`Available Developers for ${track}: ${availableDevs.length}`);
});

// Step 4: Add a New Developer
console.log("==========ADD NEW DEVELOPER==========");
let newDeveloper = {
  id: 7,
  name: "Henry",
  track: "React",
  isAvailable: true,
};

const addDeveloper = (developers, newDev) => [...developers, newDev];
const addedDeveloper = addDeveloper(developers, newDeveloper);

console.log("Original:", developers.length);
console.log("New:", addedDeveloper.length);

// Step 5: Update a Developer
console.log("==========UPDATE DEVELOPER==========");
const updateDeveloper = (developers, id, updates) => {
  return developers.map((developer) => {
    if (developer.id === id) {
      return { ...developer, ...updates };
    } else {
      return developer;
    }
  });
};

// Find dev
const dev = developers.find((developer) => developer.id === 4);
const devUpdate = {
  skills: [...dev.skills, "React"],
  isAvailable: false,
};

const updatedDeveloper = updateDeveloper(developers, 4, devUpdate);
const updated = updatedDeveloper.find((developer) => developer.id === 4);
console.log(updated);

// Step 6: Mentor Workload
console.log("==========MENTOR WORKLOAD==========");
const mentorWorkload = developers.reduce((accumulator, developer) => {
  const mentorName = developer.mentor?.name ?? "No mentor assigned";

  accumulator[mentorName] = (accumulator[mentorName] || 0) + 1;
  return accumulator;
}, {});

console.log(mentorWorkload);

// Step 7: Experience Ranking
console.log("==========EXPERIENCE RANKING==========");
const ranking = [...developers];
ranking.sort((dev1, dev2) => {
  const total1 = dev1.projects.completed + dev1.projects.ongoing;
  const total2 = dev2.projects.completed + dev2.projects.ongoing;

  return total2 - total1;
});

const result = ranking.map((dev, index) => {
  const total = dev.projects.completed + dev.projects.ongoing;

  let medal = "";

  if (index === 0) medal = "🥇";
  else if (index === 1) medal = "🥈";
  else if (index === 2) medal = "🥉";

  return `${index + 1}. ${medal} ${dev.name} - ${total} projects`;
});

result.forEach((line) => console.log(line));
