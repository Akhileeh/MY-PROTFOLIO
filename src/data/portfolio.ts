export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  branch: string;
  duration: string;
  grade: string;
  description: string;
}

export interface Skill {
  name: string;
  level: number; // 0 to 100 percentage
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  logo: string; // Tailwind color class or abbreviation
  position: string;
  duration: string;
  description: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string; // URL path or placeholder
  tags: string[];
  category: 'Web' | 'AI' | 'Mobile' | 'Backend' | 'UI/UX';
  github: string | null;
  demo: string | null;
}

export interface CertificationItem {
  id: string;
  name: string;
  organization: string;
  issueDate: string;
  logo: string;
  credentialUrl: string;
}

export interface AchievementItem {
  id: string;
  category: string;
  title: string;
  description: string;
  award: string;
  date: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide or React Icon name
}

export interface TestimonialItem {
  id: string;
  name: string;
  position: string;
  review: string;
  photo: string;
}

export interface ContactDetails {
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  instagram?: string;
  location: string;
  mapPlaceholderUrl: string;
}

export interface PortfolioData {
  hero: {
    name: string;
    titles: string[];
    introduction: string;
    resumeUrl: string | null;
  };
  about: {
    bio: string;
    careerGoals: string;
    passion: string;
    interests: string[];
    values: { title: string; desc: string }[];
    languages: string[];
  };
  education: EducationItem[];
  skills: SkillCategory[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  services: ServiceItem[];
  testimonials: TestimonialItem[];
  contact: ContactDetails;
}

export const portfolioData: PortfolioData = {
  hero: {
    name: "AKHIL CHANDRAN R",
    titles: [
      "Full Stack Developer"
    ],
    introduction: "Architecting intelligent web solutions with modern technologies and data-driven insights.",
    resumeUrl: null // Resume currently unavailable
  },
  about: {
    bio: "I am Akhil Chandran R from Kanyakumari, Tamil Nadu, currently pursuing a Bachelor of Technology in Computer Science and Engineering at Hindustan Institute of Technology and Science, Chennai. As a passionate and curious learner, I specialize in full-stack web technologies and am actively expanding my expertise in artificial intelligence. I am dedicated to continuously improving my programming skills by building impactful projects and mastering new tools. My career goal is to become a Software Engineer and contribute to innovative software products that solve real-world problems. I thrive on turning complex ideas into practical, scalable applications.",
    careerGoals: "I aspire to become a Software Engineer and develop innovative software solutions powered by Artificial Intelligence and modern technologies that address real-world challenges while continuously improving my technical and problem-solving skills.",
    passion: "I am passionate about continuously learning new technologies and improving my programming skills.",
    interests: ["Software Development", "Artificial Intelligence", "Learning New Technologies", "Reading Comics", "Listening to Music", "Problem Solving"],
    values: [
      {
        title: "Continuous Learning",
        desc: "Always exploring new technologies, frameworks, and methodologies to stay ahead of the curve."
      },
      {
        title: "Problem Solving",
        desc: "Breaking down complex real-world challenges into structured, elegant, and efficient technical solutions."
      },
      {
        title: "Team Collaboration",
        desc: "Believing that the best products are built through strong communication and collaborative effort."
      }
    ],
    languages: ["Tamil", "English", "Malayalam", "French"]
  },
  education: [
    {
      id: "edu-1",
      institution: "Hindustan Institute of Technology and Science",
      degree: "Bachelor of Technology",
      branch: "Computer Science and Engineering",
      duration: "4 Years",
      grade: "CGPA: 9.2 / 10",
      description: "Demonstrated strong academic performance with a 9.2 CGPA while actively engaging in continuous learning. Developed a deep understanding of core computer science principles, algorithms, and modern software engineering practices to prepare for a successful career in the tech industry."
    }
  ],
  skills: [
    {
      category: "Programming Languages",
      skills: [
        { name: "Python", level: 85 },
        { name: "C", level: 80 },
        { name: "C++", level: 80 },
        { name: "R", level: 70 }
      ]
    },
    {
      category: "Frontend",
      skills: [
        { name: "HTML5", level: 90 },
        { name: "CSS3", level: 90 },
        { name: "JavaScript", level: 85 }
      ]
    },
    {
      category: "Backend & Databases",
      skills: [
        { name: "Node.js", level: 80 },
        { name: "Express.js", level: 80 },
        { name: "SQLite", level: 75 }
      ]
    },
    {
      category: "Tools & Others",
      skills: [
        { name: "Git & GitHub", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "REST API Integration", level: 80 },
        { name: "Responsive Web Design", level: 85 },
        { name: "Currently Learning AI & ML", level: 40 }
      ]
    }
  ],
  experience: [
    {
      id: "exp-1",
      company: "Edoble",
      logo: "ED",
      position: "Frontend Developer Intern",
      duration: "2 Months",
      description: [
        "Developed responsive and user-friendly frontend interfaces.",
        "Integrated REST APIs to handle and display dynamic, real-time data.",
        "Worked extensively with JavaScript-based web applications.",
        "Collaborated closely with the development team to improve overall UI responsiveness and user experience."
      ],
      technologies: ["JavaScript", "REST APIs", "Real-Time Data Handling", "HTML/CSS"]
    }
  ],
  projects: [
    {
      id: "proj-1",
      title: "Personal Finance Checker",
      description: "Personal Finance Checker is a web application designed to help users manage their personal finances efficiently. Users can record daily income and expenses, categorize transactions, monitor savings, generate financial reports, and gain insights into their spending habits. The application promotes better budgeting and smarter financial decision-making through a simple and intuitive interface.",
      image: "/placeholder-project.png", // Keep placeholder image path
      tags: ["HTML", "CSS", "Node.js", "Express.js", "SQLite"],
      category: "Web",
      github: "https://github.com/Akhileeh",
      demo: null
    }
  ],
  certifications: [],
  achievements: [],
  services: [],
  testimonials: [],
  contact: {
    email: "akhilchandrana30@gmail.com",
    phone: "+91 9042126621",
    linkedin: "https://www.linkedin.com/in/akhil-chandran-872671418",
    github: "https://github.com/Akhileeh",
    instagram: "https://www.instagram.com/akhileehh__1",
    location: "Chennai, Tamil Nadu, India",
    mapPlaceholderUrl: "https://maps.google.com"
  }
};
