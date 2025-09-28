"use client";

import React,{ useState, useEffect } from "react";
import { Code2, Palette, Database, Smartphone, Zap, Trophy } from "lucide-react";

const skills = [
  { name: "Dart", level: 95, category: "mobile", icon: Code2 },
  { name: "Flutter", level: 92, category: "mobile", icon: Code2 },
  { name: "Firebase (Auth, Firestore, RTDB)", level: 90, category: "backend", icon: Database },
  { name: "REST API Integration", level: 88, category: "backend", icon: Database },
  { name: "State Management (Bloc / GetX / Provider)", level: 85, category: "mobile", icon: Code2 },
  { name: "UI/UX & Responsive Design", level: 93, category: "design", icon: Smartphone },
  { name: "Animations & Custom Widgets", level: 85, category: "design", icon: Palette },
  { name: "Git / GitHub / CI-CD", level: 90, category: "tools", icon: Zap },
  { name: "Cloud Functions", level: 75, category: "backend", icon: Database },
  { name: "Agile & Team Collaboration", level: 80, category: "tools", icon: Zap },
];

const education = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Sardar Patel University, Mandi (H.P.)",
    period: "2022 – 2024",
    description:
      "Focused on mobile and cross-platform development. Built multiple Flutter apps as academic projects, strengthening skills in Dart, Firebase, and UI/UX design."
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Himachal Pradesh University",
    period: "2018 – 2021",
    description:
      "Studied core computer science concepts, data structures, and full-stack development basics while actively contributing to college tech events."
  }
];

const experiences = [
  {
    title: "Flutter Developer",
    company: "Denovo Workspace",
    period: "2024 - Present",
    description:
      "Built 5+ high-performance Flutter applications for Android and iOS, increasing user retention by 20% with sleek, intuitive UI/UX. Integrated Firebase Realtime Database, Firestore, and REST APIs for real-time data sync, cutting latency by 15%. Optimized app performance and accessibility, boosting app-store ratings and reducing load times by 25%. Mentored 2 junior developers and established a reusable widget/component library that cut development time by 12%. Collaborated with design and backend teams to deliver responsive. ",
    technologies: ["Flutter", "Dart", "Firebase", "REST APIs", "Git"],
  },
  {
    title: "Front-end developer/Cbitss Intern",
    company: "Cbitss",
    period: "2021 - 2022",
    description:
      " Developed 5 web applications using React.js, increasing user engagement by 15%. Optimized code through reviews, reducing bugs by 10% and improving scalability by 18%.",
    technologies: ["JavaScript", "React", "CSS3", "HTML5" , "Next.js"],
  },
];

export default function About() {
  const [animatedSkills, setAnimatedSkills] = useState({});
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const timer = setTimeout(() => {
      const animated = {};
      skills.forEach((skill) => {
        animated[skill.name] = skill.level;
      });
      setAnimatedSkills(animated);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const categories = ["all","design", "backend", "tools"];
  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <div className="min-h-screen pt-20 px-4">
      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-purple-600/10 rounded-full blur-3xl animate-pulse-glow" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-8 glow-text">
            About{" "}
            <span className=" bg-clip-text ">
              Me
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto">
           Flutter Developer with 1+ years of experience crafting fast, beautiful, and reliable mobile applications. Proficient in Dart, Firebase (Auth, Firestore, Realtime DB), and REST API integration, with expertise in state management (Bloc, GetX, Provider). Successfully launched 5+ production apps, improving user engagement and retention through modern UI/UX and performance optimization. 
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 relative">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 glow-text">
            <span className=" bg-clip-text ">
              Skills & Expertise
            </span>
          </h2>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? "gradient-purple text-white glow-purple"
                    : "glass-morphism hover:glow-purple hover:text-purple-400"
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredSkills.map((skill, index) => (
              <div
                key={skill.name}
                className="glass-morphism p-6 rounded-xl hover:glow-purple transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <skill.icon className="w-6 h-6 text-purple-400" />
                    <h3 className="text-lg font-semibold">{skill.name}</h3>
                  </div>
                  <span className="text-purple-400 font-bold">
                    {skill.level}%
                  </span>
                </div>
                <div className="w-full bg-gray-800 rounded-full h-2">
                  <div
                    className="gradient-purple h-2 rounded-full transition-all duration-1000 ease-out glow-purple"
                    style={{ width: `${animatedSkills[skill.name] || 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 relative">
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl animate-pulse-glow" />

        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold text-center mb-16 glow-text">
            <span className=" bg-clip-text ">
              Experience
            </span>
          </h2>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="glass-morphism p-8 rounded-xl hover:glow-purple transition-all duration-300 relative"
              >
                <div className="absolute -left-4 top-8 w-8 h-8 gradient-purple rounded-full glow-purple" />
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {exp.title}
                    </h3>
                    <h4 className="text-xl text-purple-400 mb-2">
                      {exp.company}
                    </h4>
                  </div>
                  <div className="text-gray-400 font-medium">{exp.period}</div>
                </div>
                <p className="text-gray-300 leading-relaxed mb-6">
                  {exp.description}
                </p>
                <div className="flex flex-wrap gap-3">
                  {exp.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-4 py-2 glass-morphism rounded-full text-sm text-purple-400 border border-purple-500/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Education Section */}
<section className="py-20 relative">
  <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl animate-pulse-glow" />

  <div className="max-w-4xl mx-auto relative z-10">
    <h2 className="text-4xl font-bold text-center mb-16 glow-text">
      <span className="bg-clip-text">
        Education
      </span>
    </h2>

    <div className="space-y-12">
      {education.map((edu, index) => (
        <div
          key={index}
          className="glass-morphism p-8 rounded-xl hover:glow-purple transition-all duration-300 relative"
        >
          <div className="absolute -left-4 top-8 w-8 h-8 gradient-purple rounded-full glow-purple" />
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                {edu.degree}
              </h3>
              <h4 className="text-xl text-purple-400 mb-2">
                {edu.institution}
              </h4>
            </div>
            <div className="text-gray-400 font-medium">{edu.period}</div>
          </div>
          <p className="text-gray-300 leading-relaxed">
            {edu.details}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Stats Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Trophy, number: "1+", label: "Years Experience" },
              { icon: Code2, number: "10+", label: "Projects Completed" },
              { icon: Zap, number: "5+", label: "Technologies" },
              { icon: Smartphone, number: "100%", label: "Mobile Responsive" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center glass-morphism p-6 rounded-xl hover:glow-purple transition-all duration-300 group"
              >
                <stat.icon className="w-12 h-12 mx-auto mb-4 text-purple-400 group-hover:scale-110 transition-transform duration-300" />
                <div className="text-3xl font-bold glow-text mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
