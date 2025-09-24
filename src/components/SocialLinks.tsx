import { Github, Linkedin, Mail } from "lucide-react";

const SocialLinks = () => {
  const socialLinks = [
    {
      href: "https://github.com/ARYAN16022",
      icon: Github,
      title: "GitHub",
    },
    {
      href: "https://www.linkedin.com/in/aryan-aryan-19809129a/",
      icon: Linkedin,
      title: "LinkedIn",
    },
    {
      href: "mailto:aryan@mail.utoronto.ca",
      icon: Mail,
      title: "aryan@mail.utoronto.ca",
    },
  ];

  return (
    <div className="fixed top-6 left-6 z-50 flex flex-col gap-3">
      {socialLinks.map((link, index) => {
        const Icon = link.icon;
        return (
          <a
            key={link.title}
            href={link.href}
            target={link.href.startsWith("mailto") ? "_self" : "_blank"}
            rel="noopener noreferrer"
            title={link.title}
            className="enhanced-button w-12 h-12 rounded-2xl text-primary flex items-center justify-center transition-all duration-500 hover:text-primary-foreground hover:scale-125 hover:rotate-12 group opacity-0 animate-slide-in-left"
            style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
          >
            <Icon size={20} className="group-hover:scale-110 transition-transform duration-300" />
          </a>
        );
      })}
    </div>
  );
};

export default SocialLinks;