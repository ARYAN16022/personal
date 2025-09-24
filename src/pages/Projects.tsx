import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import BackButton from "@/components/BackButton";

const projects = [
  {
    title: "Linux Ubuntu Workshops & Videos",
    description: "The \"Linux Ubuntu Workshops & Videos\" project, in collaboration with Let's Get Together, aims to enhance digital literacy among individuals with minimal computer experience. This initiative focuses on creating a series of beginner-friendly instructional videos and an engaging workshop to teach essential Ubuntu Linux skills.",
    details: "Participants will learn basic navigation, application management, file handling, system updates, and accessibility tools. Deliverables include a playlist of instructional videos, a reference handout, and interactive sessions to empower users to confidently use Ubuntu Linux for everyday tasks, fostering greater technological accessibility and inclusion.",
    skills: ["Project Management", "Digital Literacy", "Technical Writing", "Video Production", "Linux", "Ubuntu", "Workshop Development", "Facilitation", "Online Content Creation", "Public Speaking", "Research and Development (R&D)", "Cross-team Collaboration", "Accessible Design", "Technical Support", "Public Engagement"],
  },
  {
    title: "Custom UNIX Shell in C",
    description: "Implemented a fully functional Unix-style shell called mysh in C as part of a systems programming course. The shell emulates core Bash features, including built-in commands like cd, ls, cat, wc, echo, ps, and kill.",
    details: "It supports advanced functionalities such as background job control (&), command piping (|), and custom signal handling for reliable process management. Incorporated dynamic variable expansion, recursive and depth-limited directory traversal, and robust error handling throughout. Enhanced the shell with a custom networking layer built on POSIX sockets and select(), enabling multi-client communication via start-server, start-client, and send commands. Developed using fork(), exec(), and low-level I/O system calls, and compiled with AddressSanitizer and strict warning/error flags to ensure memory safety and code robustness. Accompanied by a detailed technical walkthrough video explaining the design and architecture.",
    skills: ["Systems Programming", "Unix", "Shell Scripting", "C (Programming Language)", "Memory Management", "GNU Debugger"],
  },
  {
    title: "Paint Program",
    description: "I collaborated on a team project to modify and extend a Java-based paint program using design patterns, Scrum methodology, and Git version control. The project involved understanding and re-architecting the existing code, while focusing on improving modularity and scalability.",
    details: "Throughout the project, we worked in sprints to implement new features, including adding various shapes like Squares, Triangles, and Ovals to the drawing canvas. Our tasks included refactoring code to improve the selection mode architecture, applying design patterns like MVC (Model-View-Controller) to make the program more maintainable and extendable, and ensuring that our code met quality standards through regular commits and collaborative Git workflows.",
    skills: ["Scrum", "Model-View-Controller (MVC)", "Design Patterns", "GitHub", "Version Control"],
  },
  {
    title: "Othello Game Implementation",
    description: "I implemented various game modes, including Human vs. Human and Human vs. Computer, using AI strategies such as Greedy and Random. My tasks included designing core game mechanics like move validation and piece flipping using object-oriented principles.",
    details: "Created algorithms for the Greedy and Random AI strategies, and used JUnit to test the reliability of game functions and ensure correctness. This project strengthened my skills in Java, AI algorithms, object-oriented design, and software testing.",
    skills: ["Java", "GitHub", "Version Control", "Artificial Intelligence (AI)", "Game Development"],
  },
  {
    title: "Ride-Sharing Simulation Project",
    description: "I developed a comprehensive Ride-Sharing Simulation project that models the dynamic interactions between riders, drivers, and dispatchers in a simplified urban grid.",
    details: "The project aimed to explore how varying conditions impact rider wait times and driver efficiency through an event-driven simulation. Key contributions included designing and implementing an event-driven system, developing a dynamic dispatch system, creating rider and driver models, implementing statistical monitoring, and leveraging priority queues for optimized event sequences.",
    skills: ["Python", "Object-Oriented Design", "Event-Driven Architecture", "Algorithmic Problem-Solving", "Real-World Simulation Modeling", "Statistical Analysis"],
  },
  {
    title: "Hierarchical Data Modeling and Treemap Visualization Tool",
    description: "I developed an interactive Treemap Visualization Tool to model and analyze hierarchical data using tree structures.",
    details: "This project emphasized the practical application of algorithms, data structures, and object-oriented programming. Key contributions included designing and implementing a tree-based structure for data visualization, developing a treemap algorithm, enabling dynamic user interaction, and processing large datasets using Python and custom recursive algorithms.",
    skills: ["Python", "Recursion", "Algorithm Design", "Graphical User Interface Development", "Data Analysis", "Data Visualization"],
  },
  {
    title: "MewbileTech Inc. Project",
    description: "I developed software for the fictional MewbileTech Phone Company to analyze customer calling patterns and visualize data on a map of Toronto.",
    details: "The project emphasized object-oriented programming, data processing, and software design. Key contributions included processing call history data using JSON, designing and implementing multiple interconnected classes, developing contract types with unique billing structures, enabling data filtering and visualization using PyGame, and exploring threading for improved efficiency.",
    skills: ["Object-Oriented Programming (OOP)", "Python (Programming Language)", "Software Design", "Pygame", "Algorithm Development", "pytest", "Data Analysis", "Data Visualization"],
  },
  {
    title: "JEE Mains Exam Registration Project",
    description: "Used Python to take input from the user about their personal details and store that in a MySql database.",
    details: "The primary objective of this project was to establish a framework for addressing larger issues or simplifying an individual's life. With some adjustments, the same project could be adapted to generate a daily checklist of essential items for a person, storing the information in a MySql database for convenient access.",
    skills: ["Python (Programming Language)", "MySQL"],
  },
  {
    title: "Computer Controlled Robot",
    description: "Obstacle Avoider: Programmed robots to detect and navigate around obstacles, enhancing real-time decision-making and navigation skills.",
    details: "Pit Avoider: Designed robots to identify and avoid edges or pits, mastering safety mechanisms and robust system design. Wall Follower: Developed robots to maintain a specific distance from walls, gaining expertise in proportional control and continuous feedback systems. Computer-Controlled Robots: Integrated hardware and software to build systems remotely controlled via computer, demonstrating advanced robotics engineering and system integration.",
    skills: ["Robotics"],
  },
];

const Projects = () => {
  const [expandedProjects, setExpandedProjects] = useState<Set<number>>(new Set());

  const toggleProject = (index: number) => {
    const newExpanded = new Set(expandedProjects);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedProjects(newExpanded);
  };

  return (
    <div className="min-h-screen gradient-bg">
      <BackButton />
      
      <div className="container mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 hero-gradient-text">
          University Projects
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => {
            const isExpanded = expandedProjects.has(index);
            
            return (
              <div
                key={index}
                className="glass-card overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,194,255,0.4)] hover:-translate-y-3 hover:scale-105 opacity-0 translate-y-8 animate-bounce-in group"
                style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
              >
                <div className="p-6 relative">
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary/10 to-accent/10 rounded-bl-3xl"></div>
                  
                  <h2 className="text-xl font-bold text-foreground mb-3 relative z-10 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h2>
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <button
                    onClick={() => toggleProject(index)}
                    className="enhanced-button flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-primary transition-all duration-300 hover:scale-105 hover:shadow-lg group/btn"
                  >
                    {isExpanded ? "Show Less" : "Show More"}
                    {isExpanded ? 
                      <ChevronUp size={16} className="group-hover/btn:scale-110 transition-transform duration-300" /> : 
                      <ChevronDown size={16} className="group-hover/btn:scale-110 transition-transform duration-300" />
                    }
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-700 ${isExpanded ? 'max-h-[600px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                    <div className="border-t border-foreground/10 pt-4">
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {project.details}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.skills.map((skill, skillIndex) => (
                          <span
                            key={skillIndex}
                            className="inline-block px-3 py-1 bg-gradient-to-r from-primary/20 to-accent/20 text-primary text-xs rounded-full border border-primary/20 hover:scale-105 transition-transform duration-200"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Projects;