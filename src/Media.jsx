import React from "react";
import { Linkedin, Github, Instagram, Youtube } from "lucide-react";

export default function Media() {
  const socials = [
    {
      name: "LinkedIn",
      href: "https://linkedin.com/",
      icon: Linkedin,
      filled: "bg-[#0274b3]",
      tooltip: "bg-[#0274b3]",
    },
    {
      name: "GitHub",
      href: "https://www.github.com/",
      icon: Github,
      filled: "bg-[#24262a]",
      tooltip: "bg-[#24262a]",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/",
      icon: Instagram,
      filled:
        "bg-gradient-to-tr from-[#405de6] via-[#b33ab4] to-[#fd1f1f]",
      tooltip:
        "bg-gradient-to-tr from-[#405de6] via-[#b33ab4] to-[#fd1f1f]",
    },
    {
      name: "YouTube",
      href: "https://youtube.com/",
      icon: Youtube,
      filled: "bg-[#ff0000]",
      tooltip: "bg-[#ff0000]",
    },
  ];

  return (
      <ul className="flex items-center justify-center gap-2 mt-5 ">
        {socials.map((item) => {
          const Icon = item.icon;

          return (
            <li key={item.name} className="relative">
              {/* Tooltip */}
              <div
                className={[
                  "pointer-events-none absolute left-1/2 -translate-x-1/2 -top-8",
                  "  text-sm text-white rounded-md",
                  "opacity-0 invisible translate-y-2",
                  "transition-all duration-300",
                  "group-hover:opacity-100 group-hover:visible group-hover:-translate-y-1 ",
                  item.tooltip,
                ].join(" ")}
              >
                {item.name}
              </div>

              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.name}
                className={[
                  "group relative overflow-hidden",
                  "flex items-center justify-center",
                  "w-10 h-10 rounded-full bg-white p-2",
                  "text-[#4d4d4d]",
                  "transition-all duration-300 ease-in-out",
                  "hover:text-white hover:shadow-[3px_2px_45px_0px_rgba(0,0,0,0.12)] border border-gray-300",
                ].join(" ")}
              >
                {/* Filled background */}
                <span
                  className={[
                    "absolute left-0 bottom-0 w-full h-0",
                    "transition-all duration-300 ease-in-out",
                    "group-hover:h-full",
                    item.filled,
                  ].join(" ")}
                />

                {/* Icon */}
                <Icon className="relative z-10 w-7 h-7" />
              </a>
            </li>
          );
        })}
      </ul>
  );
}
