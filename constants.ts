import { ResumeData } from './types';

export const RESUME_DATA: ResumeData = {
  name: "Sujit Swain",
  title: "Java Developer & Full Stack Enthusiast",
  summary: "Motivated and passionate Java Developer skilled in building both GUI-based and web-based applications using Core Java, Swing, JDBC, Spring Boot, Spring Security, and REST APIs. Adept at problem-solving, developing efficient and secure backend systems, and creating user-friendly interfaces. Experienced in integrating databases with PostgreSQL and MySQL. Eager to contribute technical expertise in full-stack software development.",
  contact: {
    email: "sujitswain077@gmail.com",
    phone: "9348720753",
    location: "Khurda, Odisha, India",
    linkedin: "Sujit Swain",
    github: "Sujit-O2"
  },
  experience: [
    {
      role: "Java Developer Intern",
      company: "CodeAlpha",
      location: "Bhubaneswar",
      period: "07/2025 – 08/2025",
      description: [
        "Developed three GUI-based Java applications — Stock Market Simulator, ChatBot, and Student Grade Tracker.",
        "Utilized Core Java, Swing, AWT, JDBC, and OOP principles during the internship."
      ]
    },
    {
      role: "Session Lead (Trainee)",
      company: "TECHXERA - Programming Club, Nalonda Institute of Technology",
      location: "Bhubaneswar",
      period: "12/2023 – 09/2025",
      description: [
        "Led sessions on Java, Web Development, APIs, and Problem Solving.",
        "Mentored peers and contributed to organizing coding events and club activities."
      ]
    },
    {
      role: "Java Developer Intern",
      company: "InternPe",
      location: "Remote",
      period: "08/2024 – 09/2024",
      description: [
        "Developed interactive Java console games (Tic Tac Toe, Rock Paper Scissors, Number Guessing, Four Connect).",
        "Strengthened logic building, input/output management, and use of Java conditionals."
      ]
    }
  ],
  education: [
    {
      degree: "B.Tech in Computer Science Engineering",
      institution: "Nalanda Institute of Technology (NIT), Bhubaneswar",
      period: "10/2022 – 10/2026",
      details: [
        "CGPA: 8.5",
        "Relevant Skills: Core Java, JavaScript, MySQL, Go, Dart, JDBC, Java Swing, JSP, Python, Shell Scripting, MERN Stack."
      ]
    },
    {
      degree: "12th (English Medium)",
      institution: "Sri Aurobindo Science College, Cuttack",
      period: "2022",
      details: [
        "Score: 80%",
        "Focus: Object-Oriented Programming (OOP), HTML."
      ]
    },
    {
      degree: "10th (Oriya & English Medium)",
      institution: "H.M.T. Bidyapitha",
      period: "2020",
      details: [
        "Score: 60%"
      ]
    }
  ],
  projects: [
    {
      title: "O2_Anime_Waifu-Mobile-App",
      subtitle: "Full-Stack / Mobile App",
      period: "11/2025 – 12/2025",
      description: "GitHub repository for a mobile anime waifu app. Features interactive UI and backend integration.",
      tags: ["Flutter", "Dart", "Firebase", "GitHub"]
    },
    {
      title: "Resume-Checker",
      subtitle: "Backend & Web",
      period: "11/2025 – 12/2025",
      description: "A resume checking application backend built with Spring Boot and integrated with REST APIs.",
      tags: ["Spring Boot", "Java", "REST APIs", "GitHub"]
    },
    {
      title: "AgentAi ChatBot",
      subtitle: "AI / Backend",
      period: "11/2025",
      description: "Chatbot AI project built with Java and integrated APIs for interactive chat functionality.",
      tags: ["Java", "AI", "REST APIs"]
    },
    {
      title: "File-Encryption-And-Decryption_AES",
      subtitle: "Security Tool",
      period: "11/2025",
      description: "AES-based file encryption and decryption tool built in Java for secure data handling.",
      tags: ["Java", "AES Encryption", "File Handling"]
    },
    {
      title: "Quiz-Game-Backend-SB",
      subtitle: "Backend / Spring Boot",
      period: "11/2025",
      description: "Quiz game backend built using Spring Boot with REST APIs and database integration.",
      tags: ["Spring Boot", "Java", "REST APIs", "MySQL"]
    },
  
    {
      title: "Complaint Management System",
      subtitle: "Backend (Spring Boot)",
      period: "10/2025 – 11/2025",
      description: "Developed backend using Spring Boot & PostgreSQL. Implemented secure authentication with Spring Security/JWT, built RESTful APIs, and collaborated using GitHub.",
      tags: ["Spring Boot", "PostgreSQL", "JWT", "REST APIs"]
    },
    {
      title: "O2-Shop",
      subtitle: "Full-Stack Web Application",
      period: "09/2025 – 10/2025",
      description: "E-commerce website with product browsing, cart, checkout, and secure JWT authentication.",
      tags: ["Spring Boot", "React", "MySQL", "Razorpay"]
    },
    
    {
      title: "Stock Market Simulator",
      subtitle: "GUI Application",
      period: "07/2025 – 07/2025",
      description: "Stock trading simulator with buy/sell operations, portfolio tracking, and price fluctuations. Implemented OOP principles and file handling.",
      tags: ["Java", "OOP", "File Handling", "GUI"]
    },
    {
      title: "Java GUI Game Suite",
      subtitle: "Desktop Gaming",
      period: "10/2024 – 01/2025",
      description: "Designed 6 games (Snake, PACMAN, Memory Game, Blackjack, etc.) with custom UI, real-time mechanics, and keyboard input.",
      tags: ["Java Swing", "AWT", "Game Dev"]
    },
    {
      title: "College Management System",
      subtitle: "Administration Tool",
      period: "09/2023 – 11/2023",
      description: "GUI-based system for managing student/faculty records. Implemented multi-form navigation and JDBC database connectivity.",
      tags: ["Java Swing", "JDBC", "MySQL"]
    },
    {
      title: "ATM Banking System",
      subtitle: "Financial Simulation",
      period: "08/2023 – 09/2023",
      description: "Simulated ATM operations including login, deposit, withdrawal, and mini statements using Java AWT/Swing and JDBC.",
      tags: ["Java", "JDBC", "Banking Logic"]
    }
  ],
  skills: [
    {
      category: "Tools & Frameworks",
      skills: ["Java Swing", "AWT", "JDBC", "JSP", "Postman", "Spring Boot","Flutter", "Spring Security", "Git"]
    },
    {
      category: "Languages",
      skills: ["Core Java", "JavaScript", "C", "Python", "HTML", "Dart", "Shell Scripting", "React"]
    },
    {
      category: "Concepts & Databases",
      skills: ["OOP", "REST APIs", "SQL", "Game Logic", "MySQL"]
    }
  ],
  achievements: [
    { title: "CodeChef Winner at 2024 BPUT Tech Carnival", date: "Mar 2025" }
  ],
  certifications: [
    { name: "Postman API Fundamentals Student Expert", issuer: "Postman", date: "Oct 2024" },
    { name: "SQL Bootcamp", issuer: "Google Developer Groups", date: "Jul 2025" },
    { name: "Full Java Programming", issuer: "Tutedude", date: "Jul 2025" },
    { name: "Problem Solving (Basic)", issuer: "HackerRank", date: "Mar 2025" },
    { name: "Data Science & Analytics", issuer: "HP LIFE", date: "Oct 2024" }
  ],
  leetcode: 'https://leetcode.com/u/Sujit-O2',
  hackerrank: 'https://www.hackerrank.com/profile/sujitswain077'
};