import { useState } from "react";
import { ExternalLink, Gamepad2 } from "lucide-react";
import BackButton from "@/components/BackButton";

const games = [
  {
    title: "1st game",
    description: "Ball bouncing inside a tunnel.",
    link: "https://studio.code.org/projects/gamelab/dNu_z56WNkPQPS-vucjoazt5eH1t9dH9IewKDURxH7o",
  },
  {
    title: "2nd game",
    description: "Carrom board controlled with arrow keys.",
    link: "https://studio.code.org/projects/gamelab/N5pfTHHM9EeCXq8dtI1h0ePoKUZoE_dBfbpmiIRKXIs",
  },
  {
    title: "3rd game",
    description: "Conditional bouncy-ball mini-game.",
    link: "https://studio.code.org/projects/gamelab/nNN1RwCGoUCBzAp-9XMxPA0MsCaLYhz-itkFZRjbMFQ",
  },
  {
    title: "4th game",
    description: "Apply vegetable images in a project.",
    link: "https://studio.code.org/projects/gamelab/ezqAg_FqCSiXCK8fFDG7xqIHiaquxWZTxw5E7yhDCGE",
  },
  {
    title: "5th game",
    description: "Single-player carrom vs. Sensor Robot.",
    link: "https://studio.code.org/projects/gamelab/qbdnWNCLsxm7cS1ZzLeCqDoijQY0MaqZ0VEcvWXiH2g",
  },
  {
    title: "6th game",
    description: "Design your own game with story & goals.",
    link: "https://studio.code.org/projects/gamelab/SsHAo56YxUQnfhnbAJAnvLRBscBegsfgZ5fF8DMuFAc",
  },
  {
    title: "7th game",
    description: "Arrows destroy balloons on contact.",
    link: "https://studio.code.org/projects/gamelab/Fb3kmeTvqe0sLuj0bPe8eae3A0TVDU9ZosJ3J4a4a_Y",
  },
  {
    title: "8th game",
    description: "Improve your Fruit Ninja clone.",
    link: "https://studio.code.org/projects/gamelab/T55iO46GYxCVIIlXwLcZSrEU1qpDKcYDOI3FsgK1FXI",
  },
  {
    title: "9th game",
    description: "Monkey collects bananas and grows bigger.",
    link: "https://editor.p5js.org/goyalaryan85/full/lnEIH-cXl",
  },
  {
    title: "10th game",
    description: "Virtual squash for an injured friend.",
    link: "https://editor.p5js.org/goyalaryan85/full/-DHq_xIPS",
  },
  {
    title: "11th game",
    description: "Tom & Jerry collision detection game.",
    link: "https://aryan16022.github.io/TOM-CATCHES-JERRY/",
  },
  {
    title: "12th game",
    description: "Car-crash safety simulator.",
    link: "https://aryan16022.github.io/GCSO/",
  },
  {
    title: "13th game",
    description: "Bullet-vs-wall reliability test.",
    link: "https://aryan16022.github.io/CAN-THE-BULLET-DAMAGE-A-WALL-/",
  },
  {
    title: "14th game",
    description: "Precision package-drop mission.",
    link: "https://aryan16022.github.io/SUPPLY-MISSION-C23/",
  },
  {
    title: "15th game",
    description: "Trash-can paper-ball challenge.",
    link: "https://aryan16022.github.io/CRUMPLED-BALLS/",
  },
  {
    title: "16th game",
    description: "Newton's Cradle momentum demo.",
    link: "https://aryan16022.github.io/project-27/",
  },
  {
    title: "17th game",
    description: "Plinko with live scoring.",
    link: "https://aryan16022.github.io/PLINKO-WITH-SCORES/",
  },
  {
    title: "18th game",
    description: "Stone-throwing mango plucker.",
    link: "https://aryan16022.github.io/PROJECT-28-PLUCKING-THE-MANGOES-/",
  },
  {
    title: "19th game",
    description: "Superhero vs monster — debug & improve.",
    link: "https://aryan16022.github.io/PROJECT-34-KILL-THE-MONSTER-/",
  },
  {
    title: "20th game",
    description: "Multiplayer quiz for Prakriti.",
    link: "https://aryan16022.github.io/PROJECT-37-MY-QUIZ-2-/",
  },
  {
    title: "21st game",
    description: "Add end/reset to hungry kangaroo.",
    link: "https://aryan16022.github.io/Project-39-KANGAROO-IN-JUNGLE-2-/",
  },
  {
    title: "22nd game",
    description: "Virtual rifle range for Jack.",
    link: "https://aryan16022.github.io/project-42-shooting-range-/",
  },
  {
    title: "23rd game",
    description: "Treasure cave guardian quiz.",
    link: "https://aryan16022.github.io/PROJECT-43-TREASURE-HUNT-/",
  },
  {
    title: "24th game",
    description: "Final bug-fix & release showcase.",
    link: "https://aryan16022.github.io/SAVE-THE-CASTLE/",
  },
];

const GamingPortfolio = () => {
  const [expandedGames, setExpandedGames] = useState<Set<number>>(new Set());

  const toggleGame = (index: number) => {
    const newExpanded = new Set(expandedGames);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedGames(newExpanded);
  };

  return (
    <div className="min-h-screen gradient-bg floating-particles">
      <BackButton />
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 hero-gradient-text">
          My Game Portfolio
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {games.map((game, index) => {
            const isExpanded = expandedGames.has(index);
            
            return (
              <div
                key={index}
                className="glass-card overflow-hidden transition-all duration-500 hover:shadow-[0_0_30px_hsl(var(--primary)),0_0_60px_hsl(var(--primary))] hover:-translate-y-2 hover:scale-105 opacity-0 translate-y-8 animate-bounce-in group"
                style={{ animationDelay: `${index * 0.02}s`, animationFillMode: 'forwards' }}
              >
                <button
                  onClick={() => toggleGame(index)}
                  className="w-full text-left p-6 text-lg font-bold text-foreground transition-all duration-300 hover:bg-foreground/5 relative group/btn"
                >
                  <div className="flex items-center justify-between">
                    <span className="group-hover/btn:text-primary transition-colors duration-300">
                      {game.title}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                      <span 
                        className="text-primary text-xs transition-transform duration-500" 
                        style={{ transform: `rotate(${isExpanded ? '180deg' : '0deg'})` }}
                      >
                        ▼
                      </span>
                    </div>
                  </div>
                </button>
                
                <div className={`overflow-hidden transition-all duration-700 ${isExpanded ? 'max-h-96 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                      <Gamepad2 className="w-8 h-8 text-primary" />
                    </div>
                    <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                      {game.description}
                    </p>
                    <a
                      href={game.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="enhanced-button inline-flex items-center gap-3 px-6 py-3 rounded-xl text-sm font-semibold text-primary transition-all duration-300 hover:scale-110 hover:shadow-lg group/link"
                    >
                      <Gamepad2 size={16} className="group-hover/link:scale-110 transition-transform duration-300" />
                      Play Game
                      <ExternalLink size={16} className="group-hover/link:scale-110 group-hover/link:translate-x-1 transition-all duration-300" />
                    </a>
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

export default GamingPortfolio;