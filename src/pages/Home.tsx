import { Gamepad2, Briefcase, Users, FolderOpen } from "lucide-react";
import NavigationCard from "@/components/NavigationCard";
import SocialLinks from "@/components/SocialLinks";

const Home = () => {
  return (
    <div className="min-h-screen gradient-bg floating-particles relative">
      <SocialLinks />
      
      <main className="flex flex-col items-center justify-center min-h-screen px-8 relative z-10">
        <div className="text-center mb-16 opacity-0 animate-bounce-in [animation-delay:0.2s] [animation-fill-mode:forwards]">
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 hero-gradient-text enhanced-text">
            Aryan • CS & Stats @ UTM
          </h1>
          <p className="max-w-3xl mx-auto text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed enhanced-text">
            3<sup>rd</sup>-year double-major in{" "}
            <strong className="text-foreground font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Computer Science & Statistics
            </strong>
            <br />
            with a minor in{" "}
            <strong className="text-foreground font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Mathematics
            </strong>{" "}
            at University of Toronto Mississauga
          </p>
          <div className="flex items-center justify-center gap-2 text-muted-foreground/60 text-sm animate-float">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
            <span>Building the future through code and data</span>
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse [animation-delay:1s]"></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
          {[
            {
              to: "/gaming-portfolio",
              icon: Gamepad2,
              title: "Gaming Portfolio",
              description: "24 interactive games and projects",
              delay: "0.4s"
            },
            {
              to: "/projects",
              icon: FolderOpen,
              title: "University Projects",
              description: "Academic and research projects",
              delay: "0.5s"
            },
            {
              to: "/involvement",
              icon: Users,
              title: "Campus Involvement",
              description: "Leadership and community engagement",
              delay: "0.6s"
            },
            {
              to: "/experience",
              icon: Briefcase,
              title: "Professional Experience",
              description: "Internships and work history",
              delay: "0.7s"
            }
          ].map((card, index) => (
            <div
              key={card.to}
              className="opacity-0 animate-fade-in"
              style={{ animationDelay: card.delay, animationFillMode: 'forwards' }}
            >
              <NavigationCard {...card} />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Home;