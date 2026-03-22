import React, { useState } from "react";
import CornerBrackets from "./CornerBrackets";

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState("design");
  const portfolioTabs = [
    {
      id: "develop",
      title: "Develop",
      description:
        "I started by building websites with JavaScript. Now, I craft them with React, Node.js, and a touch of magic!",
      skills: ["Adaptive Design", "React UI", "Tailwind CSS"],
    },
    {
      id: "design",
      title: "Design",
      description:
        "I started designing as a hobby, but like all good hobbies, it slowly crept into my professional career.",
      skills: ["UI Design", "Motion", "WebGL", "Three.js"],
    },
  ];

  return (
    <div className="w-full max-w-md h-[400px] bg-[#050505b9] backdrop-blur-2xl flex flex-col rounded-sm">
      {portfolioTabs.map((tab) => (
        <div
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`relative p-8 cursor-pointer flex flex-col overflow-hidden transition-all duration-500 ease-in-out border-1 border-gray-700 ${
            activeTab === tab.id
              ? "flex-1 bg-[#0a0a0a]"
              : "h-[100px] shrink-0 hover:bg-[#0a0a0a]"
          }`}
        >
          <CornerBrackets />

          <h2 className="text-2xl font-bold uppercase tracking-widest text-white h-8">
            {tab.title}
          </h2>

          <div
            className={`mt-4 flex flex-col justify-between h-full transition-opacity duration-500 ${
              activeTab === tab.id ? "opacity-100 delay-150" : "opacity-0"
            }`}
          >
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
                Description
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {tab.description}
              </p>
            </div>

            <div className="mt-auto">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-3">
                Skillset & Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {/* 3. Nested Map Function: Loops through the skills array */}
                {tab.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-[10px] font-medium uppercase tracking-wider rounded-full border border-gray-700 text-gray-400 bg-black"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
