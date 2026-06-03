"use client";
import React from "react";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiJavascript,
  SiPython,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiSupabase,
  SiExpress,
  SiNestjs,
  SiHtml5,
  SiCss,
  SiGit,
  SiDocker,
  SiVercel,
  SiFigma,
  SiTailwindcss,
} from "@icons-pack/react-simple-icons";

// Dictionary of official brand colors for each tech stack
const brandColors = {
  react: "#61DAFB",
  nextjs: "currentColor", // dynamic to match theme
  nodejs: "#339933",
  typescript: "#3178C6",
  javascript: "#F7DF1E",
  python: "#3776AB",
  mongodb: "#47A248",
  postgresql: "#4169E1",
  firebase: "#FFCA28",
  supabase: "#3ECF8E",
  express: "currentColor", // dynamic to match theme
  nestjs: "#E0234E",
  html5: "#E34F26",
  css3: "#1572B6",
  git: "#F05032",
  docker: "#2496ED",
  aws: "#FF9900",
  vercel: "currentColor", // dynamic to match theme
  figma: "#F24E1E",
  tailwindcss: "#06B6D4",
};

export function TechIcon({ name, size = 24, ...props }) {
  const normalizedName = name.toLowerCase().replace(/[\s.-]/g, "");
  const color = brandColors[normalizedName] || "currentColor";

  switch (normalizedName) {
    case "react":
      return <SiReact size={size} color={color} {...props} />;
    case "nextjs":
      return <SiNextdotjs size={size} color={color} {...props} />;
    case "nodejs":
      return <SiNodedotjs size={size} color={color} {...props} />;
    case "typescript":
      return <SiTypescript size={size} color={color} {...props} />;
    case "javascript":
      return <SiJavascript size={size} color={color} {...props} />;
    case "python":
      return <SiPython size={size} color={color} {...props} />;
    case "mongodb":
      return <SiMongodb size={size} color={color} {...props} />;
    case "postgresql":
      return <SiPostgresql size={size} color={color} {...props} />;
    case "firebase":
      return <SiFirebase size={size} color={color} {...props} />;
    case "supabase":
      return <SiSupabase size={size} color={color} {...props} />;
    case "express":
      return <SiExpress size={size} color={color} {...props} />;
    case "nestjs":
      return <SiNestjs size={size} color={color} {...props} />;
    case "html5":
      return <SiHtml5 size={size} color={color} {...props} />;
    case "css3":
      return <SiCss size={size} color={color} {...props} />;
    case "git":
      return <SiGit size={size} color={color} {...props} />;
    case "docker":
      return <SiDocker size={size} color={color} {...props} />;
    case "aws":
      return (
        <svg viewBox="0 0 24 24" width={size} height={size} fill="none" {...props}>
          {/* AWS Smile Arrow */}
          <path
            d="M18.8 17.5c-2.2 1.5-4.9 2.3-7.8 2.3-2.8 0-5.5-.8-7.7-2.3L2 18.8c2.8 2 6.2 3.2 9 3.2s6.2-1.2 9-3.2l-1.2-1.3zm.8-1c-.2-.4-.7-.6-1.1-.4l-1.8.7c-.4.2-.6.7-.4 1.1.2.4.7.6 1.1.4l.7-.3-.5.7c-.3.4-.1.9.3 1.2.4.3.9.1 1.2-.3l.9-1.5c.2-.4.1-.9-.4-1.2z"
            fill={color}
          />
          {/* AWS lowercase text */}
          <text
            x="2"
            y="13"
            fill="currentColor"
            fontSize="11"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
            letterSpacing="-0.2"
          >
            aws
          </text>
        </svg>
      );
    case "vercel":
      return <SiVercel size={size} color={color} {...props} />;
    case "figma":
      return <SiFigma size={size} color={color} {...props} />;
    case "tailwindcss":
      return <SiTailwindcss size={size} color={color} {...props} />;
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          width={size}
          height={size}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          {...props}
        >
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
      );
  }
}
