"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useI18n } from "@/context/I18nProvider";
import {
  personalInfo,
  technologies,
  projects,
  projectDetails,
  contactInfo,
  socialLinks,
  timelineData,
} from "@/data/data";
import "./terminal.css";

function getBannerLines() {
  return [
    { text: "╔══════════════════════════════════════════╗", className: "terminal-banner" },
    { text: "║     Luca Jallinsky — Interactive Shell   ║", className: "terminal-banner" },
    { text: "║     Type 'help' for available commands   ║", className: "terminal-banner" },
    { text: "╚══════════════════════════════════════════╝", className: "terminal-banner" },
    { text: "", className: "" },
  ];
}

export default function TerminalPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  // Show banner on mount
  useEffect(() => {
    const bannerLines = getBannerLines();
    setHistory(
      bannerLines.map((line) => ({
        type: "output",
        text: line.text,
        className: line.className,
      })),
    );
  }, []);

  // Auto-scroll to bottom on new history
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  // Focus input when clicking anywhere on terminal body
  const handleBodyClick = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  // ---------------------------------------------------------------------------
  // Command handlers
  // ---------------------------------------------------------------------------
  const commands = {
    help: () => [
      { text: t('terminal.helpTitle'), className: "terminal-output--yellow" },
      { text: "", className: "" },
      { text: `  help, ?           ${t('terminal.help')}`, className: "terminal-output--white" },
      { text: `  whoami            ${t('terminal.whoami')}`, className: "terminal-output--white" },
      { text: `  about, cat about  ${t('terminal.about')}`, className: "terminal-output--white" },
      { text: `  skills, ls skills ${t('terminal.skills')}`, className: "terminal-output--white" },
      { text: `  projects, ls      ${t('terminal.projects')}`, className: "terminal-output--white" },
      { text: `  project [id]      ${t('terminal.project')}`, className: "terminal-output--white" },
      { text: `  timeline, history ${t('terminal.timeline')}`, className: "terminal-output--white" },
      { text: `  contact, mail     ${t('terminal.contact')}`, className: "terminal-output--white" },
      { text: `  social            ${t('terminal.social')}`, className: "terminal-output--white" },
      { text: `  date              ${t('terminal.date')}`, className: "terminal-output--white" },
      { text: `  uptime            ${t('terminal.uptime')}`, className: "terminal-output--white" },
      { text: `  neofetch          ${t('terminal.neofetch')}`, className: "terminal-output--white" },
      { text: `  banner            ${t('terminal.banner')}`, className: "terminal-output--white" },
      { text: `  clear             ${t('terminal.clear')}`, className: "terminal-output--white" },
      { text: `  exit, logout      ${t('terminal.exit')}`, className: "terminal-output--white" },
      { text: `  cd /home, cd ..   ${t('terminal.cdHome')}`, className: "terminal-output--white" },
      { text: `  sudo <cmd>        ${t('terminal.sudo')}`, className: "terminal-output--white" },
      { text: "", className: "" },
      { text: `  ${t('terminal.tip')}`, className: "terminal-output--dim" },
    ],

    whoami: () => {
      const p = personalInfo;
      return [
        { text: `${p.name}`, className: "terminal-output--green" },
        { text: `${p.role}`, className: "terminal-output--white" },
        { text: `📍 ${p.location}`, className: "terminal-output--white" },
        { text: `📧 ${p.email}`, className: "terminal-output--white" },
        { text: `${p.available ? "✅ " + t('hero.badge') : "❌ No disponible"}`, className: "terminal-output--green" },
      ];
    },

    about: () => [{ text: personalInfo.bio, className: "terminal-output--white" }],

    skills: () => [
      { text: `${t('terminal.skillsLabel')} (${technologies.length}):`, className: "terminal-output--yellow" },
      { text: "", className: "" },
      { text: technologies.map((techName) => `  • ${techName}`).join("\n"), className: "terminal-output--green" },
    ],

    projects: () => {
      const lines = [
        { text: `${t('terminal.projectsLabel')} (${projects.length}):`, className: "terminal-output--yellow" },
        { text: "", className: "" },
      ];
      projects.forEach((p) => {
        lines.push({ text: `  [${p.category}] ${p.title}`, className: "terminal-output--white" });
        lines.push({
          text: `    → ${p.shortDescription.substring(0, 80)}...`,
          className: "terminal-output--dim",
        });
        lines.push({ text: `    → tags: ${p.tags.join(", ")}`, className: "terminal-output--blue" });
        lines.push({ text: "", className: "" });
      });
      return lines;
    },

    project: (args) => {
      if (!args || args.length === 0) {
        return [{ text: t('terminal.usageProject'), className: "terminal-output--red" }];
      }
      const id = args[0].replace(/[/']/g, "");
      const project = projects.find((p) => p.id === id);
      if (!project) {
        return [
          { text: `'${id}'${t('terminal.projectNotFound')}`, className: "terminal-output--red" },
        ];
      }
      const detail = projectDetails.find((d) => d.id === id);
      return [
        { text: `${project.title}`, className: "terminal-output--green" },
        { text: `  ${t('terminal.category')}: ${project.category}`, className: "terminal-output--yellow" },
        { text: `  ${project.shortDescription}`, className: "terminal-output--white" },
        { text: `  Tags: ${project.tags.join(", ")}`, className: "terminal-output--blue" },
        ...(detail
          ? [
              { text: "", className: "" },
              {
                text: `  ${t('terminal.challenge')}: ${detail.details.problem.substring(0, 120)}...`,
                className: "terminal-output--dim",
              },
              {
                text: `  ${t('terminal.solution')}: ${detail.details.solution.substring(0, 120)}...`,
                className: "terminal-output--dim",
              },
            ]
          : []),
      ];
    },

    timeline: () => {
      const lines = [{ text: `${t('terminal.timeline')}:`, className: "terminal-output--yellow" }, { text: "", className: "" }];
      timelineData.forEach((t) => {
        const icon = t.type === "education" ? "📖" : "💼";
        lines.push({
          text: `  ${icon} [${t.year}] ${t.title} @ ${t.organization}`,
          className: "terminal-output--green",
        });
        lines.push({
          text: `     ${t.description.substring(0, 100)}...`,
          className: "terminal-output--dim",
        });
        lines.push({ text: "", className: "" });
      });
      return lines;
    },

    contact: () => [
      { text: `📧 ${contactInfo.email}`, className: "terminal-output--white" },
      { text: `📞 ${contactInfo.phone}`, className: "terminal-output--white" },
      { text: `📍 ${contactInfo.location}`, className: "terminal-output--white" },
    ],

    social: () =>
      socialLinks.map((s) => ({
        text: `  ${s.name}: ${s.url}`,
        className: "terminal-output--blue",
      })),

    date: () => [{ text: new Date().toLocaleString("es-AR"), className: "terminal-output--green" }],

    uptime: () => [
      { text: t('terminal.sessionActive'), className: "terminal-output--green" },
    ],

    neofetch: () => [
      { text: "  luca@portfolio", className: "terminal-output--green" },
      { text: "  ------------", className: "terminal-output--dim" },
      { text: "  OS:       Portfolio v1.0", className: "terminal-output--white" },
      { text: "  Host:     Vercel Edge", className: "terminal-output--white" },
      { text: "  Kernel:   Next.js 16.2.4", className: "terminal-output--white" },
      { text: "  Shell:    /bin/bash (simulado)", className: "terminal-output--white" },
      {
        text: `  Uptime:   ${Math.floor(Math.random() * 30) + 1} days`,
        className: "terminal-output--white",
      },
      {
        text: `  Packages: ${technologies.length} tech stacks`,
        className: "terminal-output--white",
      },
      {
        text: `  Memory:   ${projects.length} ${t('terminal.memory')}`,
        className: "terminal-output--white",
      },
    ],

    banner: () => getBannerLines(),
  };

  // ---------------------------------------------------------------------------
  // Command processing
  // ---------------------------------------------------------------------------
  const processCommand = useCallback(
    (cmdText) => {
      const trimmed = cmdText.trim();
      const commandEntry = { type: "command", text: cmdText };

      // Empty input — just show prompt, no output
      if (!trimmed) {
        setHistory((prev) => [...prev, commandEntry]);
        return;
      }

      const parts = trimmed.split(/\s+/);
      const command = parts[0].toLowerCase();
      const args = parts.slice(1);

      // --- Alias resolution ---
      const commandAliases = {
        "?": "help",
        mail: "contact",
        history: "timeline",
        logout: "exit",
      };
      const resolvedCommand = Object.hasOwn(commandAliases, command) ? commandAliases[command] : command;

      let outputLines = [];

      // --- Side-effect commands (clear, exit, cd) ---
      if (resolvedCommand === "clear") {
        setHistory([]);
        return;
      }

      if (resolvedCommand === "exit") {
        setHistory((prev) => [
          ...prev,
          commandEntry,
          { type: "output", text: t('terminal.closing'), className: "terminal-output--yellow" },
        ]);
        setTimeout(() => router.push("/"), 1000);
        return;
      }

      if (resolvedCommand === "cd") {
        setHistory((prev) => [
          ...prev,
          commandEntry,
          { type: "output", text: t('terminal.returning'), className: "terminal-output--dim" },
        ]);
        setTimeout(() => router.push("/"), 500);
        return;
      }

      // --- ls ---
      if (resolvedCommand === "ls") {
        if (args.length > 0) {
          const target = args[0].toLowerCase();
          if (target === "skills" || target === "tecnologías" || target === "tecnologias" || target === "technologies") {
            outputLines = commands.skills();
          } else if (target === "projects" || target === "proyectos" || target === "projects") {
            outputLines = commands.projects();
          } else {
            outputLines = [
              { text: `-bash: ls: ${target}: ${t('terminal.notFound')}`, className: "terminal-output--red" },
            ];
          }
        } else {
          outputLines = commands.projects();
        }
      }
      // --- cat ---
      else if (resolvedCommand === "cat") {
        if (args.length > 0) {
          const target = args[0].toLowerCase();
          if (target === "about") {
            outputLines = commands.about();
          } else if (target.startsWith("projects/") || target.startsWith("project/")) {
            const id = target.split("/")[1];
            outputLines = commands.project([id]);
          } else {
            outputLines = [
              { text: `-bash: cat: ${target}: ${t('terminal.notFound')}`, className: "terminal-output--red" },
            ];
          }
        } else {
          outputLines = [
            {
                text: t('terminal.usageCat'),
                className: "terminal-output--red",
              },
          ];
        }
      }
      // --- project ---
      else if (resolvedCommand === "project") {
        outputLines = commands.project(args);
      }
      // --- sudo ---
      else if (resolvedCommand === "sudo") {
        outputLines = [{ text: t('terminal.sudoNotFound'), className: "terminal-output--red" }];
      }
      // --- Regular commands ---
      else if (Object.hasOwn(commands, resolvedCommand)) {
        outputLines = commands[resolvedCommand](args);
      }
      // --- Unknown command ---
      else {
        outputLines = [{ text: `-bash: ${command}: command not found`, className: "terminal-output--red" }];
      }

      setHistory((prev) => [
        ...prev,
        commandEntry,
        ...outputLines.map((line) => ({
          type: "output",
          text: line.text,
          className: line.className,
        })),
      ]);
    },
    [router, t],
  );

  // ---------------------------------------------------------------------------
  // Input handlers
  // ---------------------------------------------------------------------------
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter") {
        const cmd = input;
        setCommandHistory((prev) => [...prev, cmd]);
        setHistoryIndex(-1);
        setInput("");
        processCommand(cmd);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (commandHistory.length === 0) return;
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIndex === -1) return;
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput("");
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    },
    [input, commandHistory, historyIndex, processCommand],
  );

  const handleInputChange = useCallback((e) => {
    setInput(e.target.value);
  }, []);

  // ---------------------------------------------------------------------------
  // Render
  // ---------------------------------------------------------------------------
  return (
    <div className="terminal-page">
      <div className="terminal-window">
        {/* Terminal header — traffic-light dots */}
        <div className="terminal-header">
          <span className="terminal-dot terminal-dot--red" />
          <span className="terminal-dot terminal-dot--yellow" />
          <span className="terminal-dot terminal-dot--green" />
          <span className="terminal-title">terminal — Luca Jallinsky</span>
        </div>

        {/* Terminal body */}
        <div className="terminal-body" ref={bodyRef} onClick={handleBodyClick}>
          {history.map((entry, i) => {
            if (entry.type === "command") {
              return (
                <div key={i} className="terminal-line">
                  <span className="terminal-prompt-text">luca@portfolio:~$ </span>
                  <span className="terminal-output--white">{entry.text}</span>
                </div>
              );
            }
            return (
              <div key={i} className={`terminal-line ${entry.className || ""}`}>
                {entry.text}
              </div>
            );
          })}

          {/* Current prompt + input + cursor */}
          <div className="terminal-prompt">
            <span className="terminal-prompt-text">luca@portfolio:~$</span>
            <div className="terminal-input-wrapper">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                className="terminal-input"
                autoFocus
                spellCheck="false"
                autoComplete="off"
                aria-label="Terminal input"
              />
              <span className="terminal-cursor" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
