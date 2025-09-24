import BackButton from "@/components/BackButton";

const experiences = [
  {
    title: "Associate Software Engineer Trainee",
    company: "inMorphis",
    period: "May 2025 – Present",
    location: "Hybrid, Noida",
    description: null,
  },
  {
    title: "Community Engagement Associate",
    company: "UofT AI",
    period: "Jun 2025 – Present",
    location: "Hybrid, Mississauga",
    description: "Organize AI-focused events such as workshops, speaker sessions, and networking nights. Manage community engagement through digital channels and promote inclusivity in AI learning by collaborating with students, researchers, and external organizations.",
  },
  {
    title: "Assistant Web Developer",
    company: "DEM Association",
    period: "Nov 2024 – Apr 2025",
    location: "Part-time, On-site",
    description: "Maintained and updated the DEMA website, assisted with content updates, and resolved technical issues to improve user experience. Collaborated with the Web Director and other team members to ensure the digital presence of DEMA was consistent and effective.",
  },
  {
    title: "Summer Intern – Data Analytics & Front-End",
    company: "IBM SkillsBuild",
    period: "Jun 2024 – Aug 2024",
    location: "Remote, India",
    description: "Completed a 6-week internship focused on Data Analytics and Front-End Web Development. Participated in masterclasses, worked on real-world projects, applied design thinking, and created dashboards and web interfaces. Collaborated with peers and mentors, delivering a capstone presentation to IBM SMEs.",
  },
  {
    title: "Cyber-Security Intern",
    company: "WhizHack Technologies",
    period: "Jul 2022 – Nov 2022",
    location: "Hybrid, Gurugram",
    description: "Conducted Vulnerability Assessment and Penetration Testing (VAPT) focusing on SQL injection and XSS. Solved CTFs, researched security tools like Nmap and Wireshark, and contributed to the security team by analyzing threats and reporting vulnerabilities with precision.",
  },
  {
    title: "Student Developer – Game & App Dev",
    company: "WhiteHat Jr",
    period: "Aug 2020 – Sep 2023",
    location: "Remote, India",
    description: "Learned and applied concepts in Java, mobile app development, and game design. Built interactive applications and games, enhanced coding logic and UI/UX design skills, and collaborated in peer projects. This journey laid the foundation for further software development pursuits.",
  },
];

const ProfessionalExperience = () => {
  return (
    <div className="min-h-screen gradient-bg">
      <BackButton />
      
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 hero-gradient-text">
          Professional Experience
        </h1>
        
        <div className="max-w-5xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="professional-card p-8 opacity-0 translate-y-8 animate-bounce-in group relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-card-foreground/5 to-transparent rounded-bl-3xl"></div>
              
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-card-foreground mb-3 group-hover:scale-105 transition-transform duration-300">
                  {exp.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-card-foreground/10 rounded-full text-card-foreground/90 text-sm font-medium">
                    {exp.company}
                  </span>
                  <span className="text-card-foreground/70 text-sm">•</span>
                  <span className="text-card-foreground/80 text-sm font-medium">
                    {exp.period}
                  </span>
                  <span className="text-card-foreground/70 text-sm">•</span>
                  <span className="text-card-foreground/80 text-sm">
                    {exp.location}
                  </span>
                </div>
                {exp.description && (
                  <p className="text-card-foreground/90 leading-relaxed text-base">
                    {exp.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfessionalExperience;