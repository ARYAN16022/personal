import BackButton from "@/components/BackButton";

const involvements = [
  {
    title: "UTM Table Tennis Club – Secretary",
    organization: "University of Toronto",
    period: "Oct 2024 – Present",
    location: "On-site",
    description: "As Secretary of the UTM Table Tennis Club, I coordinate meetings, manage member rosters, and help plan practices and tournaments. I ensure smooth communication within the club and contribute to a vibrant sporting culture on campus.",
  },
  {
    title: "UTM Bollywood – Marketing Associate",
    organization: "UTM Bollywood",
    period: "Sep 2024 – Present",
    location: "Hybrid",
    description: "Designed and executed marketing campaigns to promote cultural events, increasing student engagement and attendance. Managed social media platforms, created vibrant and engaging content, and collaborated with the creative team on promotional materials such as posters and videos.",
  },
  {
    title: "URSA – Event Coordinator",
    organization: "URSA",
    period: "Nov 2023 – Apr 2024",
    location: "On-site",
    description: "Planned and organized academic and research-based events for undergraduate students. Supported event logistics, collaborated with team members, and facilitated communication between participants and faculty, enhancing campus engagement with research opportunities.",
  },
  {
    title: "Under-18 Football – Goalkeeper",
    organization: "Delhi Public School, India",
    period: "Apr 2022 – Apr 2023",
    location: "",
    description: "As the school football team's goalkeeper, I was responsible for organizing the defense, making crucial saves during matches, and training rigorously with the team. This role enhanced my leadership, reflexes, and ability to perform under pressure.",
  },
  {
    title: "Table Tennis – Team Captain",
    organization: "Delhi Public School, India",
    period: "Apr 2022 – Apr 2023",
    location: "",
    description: "Led the school's table tennis team through inter-school tournaments, developed practice routines, and mentored junior players. I fostered a collaborative and competitive spirit that helped elevate the team's performance and camaraderie.",
  },
  {
    title: "House – Vice Captain",
    organization: "Delhi Public School, India",
    period: "Apr 2021 – Apr 2022",
    location: "",
    description: "Managed over 200 students in house-related activities, from sports competitions to academic and cultural events. Motivated students, ensured participation, and played a key leadership role in organizing school-wide initiatives and maintaining discipline and unity.",
  },
  {
    title: "Robotics – Student (Projects)",
    organization: "SP Robotic Works",
    period: "Oct 2021 – Nov 2021",
    location: "Remote",
    description: "Completed robotics projects including obstacle avoiders, wall-followers, and computer-controlled systems. Gained hands-on experience in hardware-software integration, problem-solving, and developing intelligent systems using real-time sensor data.",
  },
];

const Involvement = () => {
  return (
    <div className="min-h-screen gradient-bg">
      <BackButton />
      
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 hero-gradient-text">
          Campus Involvement
        </h1>
        
        <div className="max-w-5xl mx-auto space-y-8">
          {involvements.map((involvement, index) => (
            <div
              key={index}
              className="professional-card p-8 opacity-0 translate-y-8 animate-bounce-in group relative overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-card-foreground/5 to-transparent rounded-bl-3xl"></div>
              
              <div className="relative z-10">
                <h2 className="text-2xl font-bold text-card-foreground mb-3 group-hover:scale-105 transition-transform duration-300">
                  {involvement.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-card-foreground/10 rounded-full text-card-foreground/90 text-sm font-medium">
                    {involvement.organization}
                  </span>
                  <span className="text-card-foreground/70 text-sm">•</span>
                  <span className="text-card-foreground/80 text-sm font-medium">
                    {involvement.period}
                  </span>
                  {involvement.location && (
                    <>
                      <span className="text-card-foreground/70 text-sm">•</span>
                      <span className="text-card-foreground/80 text-sm">
                        {involvement.location}
                      </span>
                    </>
                  )}
                </div>
                <p className="text-card-foreground/90 leading-relaxed text-base">
                  {involvement.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Involvement;