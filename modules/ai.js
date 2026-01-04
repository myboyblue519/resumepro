// modules/ai.js - MOCK VERSION (real API needs proxy/backend)
async function aiOptimizeResume(rawExp, jobTitle) {
  // Simulate AI delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const mockResume = {
    basics: {
      name: "John Doe",
      summary: `ATS-optimized summary for ${jobTitle}: Dynamic fullstack developer with expertise in modern web technologies. Proven track record delivering high-performance applications.`
    },
    work: [
      {
        position: "Senior Fullstack Developer",
        company: "TechCorp",
        startDate: "2023-01",
        endDate: "Present",
        highlights: [
          "Engineered scalable React/Node.js applications serving 50k+ users",
          "Led migration to TypeScript reducing bugs 60%",
          "Optimized APIs achieving 200ms average response time"
        ]
      },
      {
        position: "Frontend Engineer",
        company: "StartupXYZ",
        startDate: "2021-06",
        endDate: "2022-12",
        highlights: [
          "Built responsive UIs with React, Redux, Tailwind CSS",
          "Integrated REST/GraphQL APIs improving UX 40%",
          "Collaborated with design team on 10+ features"
        ]
      }
    ],
    skills: [
      { keywords: ["JavaScript", "TypeScript", "React", "Node.js"] },
      { keywords: ["MongoDB", "PostgreSQL", "AWS"] },
      { keywords: ["Docker", "Git", "Agile"] }
    ],
    education: [
      {
        institution: "University of Technology",
        area: "Computer Science",
        studyType: "BSc"
      }
    ]
  };
  
  // Tweak based on input
  if (rawExp.toLowerCase().includes('google')) {
    mockResume.work[1].company = 'Google';
  }
  
  return mockResume;
}
