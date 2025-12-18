'use client';

import { Card } from "./ui/card"
import { Code, Zap, Shield, Users } from "lucide-react"
import Image from "next/image"
import React from 'react';

const techs = [
  { name: "TypeScript", icon: "/icons/typescript.png", desc: "Type-safe development" },
  { name: "React", icon: "/icons/react.png", desc: "Modern UI library" },
  { name: "Next.js", icon: "/icons/nextjs.png", desc: "Full-stack React framework" },
  { name: "Node.js", icon: "/icons/nodejs.png", desc: "Backend runtime" },
  { name: "JavaScript", icon: "/icons/javascript.png", desc: "Dynamic web language" },
  { name: "Docker", icon: "/icons/docker.png", desc: "Containerization platform" },
  { name: "MongoDB", icon: "/icons/mongodb.png", desc: "NoSQL database" },
  { name: "Tailwind CSS", icon: "/icons/tailwindcss.png", desc: "Utility-first CSS" },
  { name: "HTML", icon: "/icons/html.png", desc: "Web structure" },
  { name: "CSS", icon: "/icons/css.png", desc: "Styling web pages" },
]

interface TechItemProps {
  name: string
  icon: string
  desc: string
  onMouseEnter: (pos: { x: number; y: number }, desc: string) => void
  onMouseLeave: () => void
}

function TechItem({ name, icon, desc, onMouseEnter, onMouseLeave }: TechItemProps) {
  return (
    <div
      onMouseEnter={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        onMouseEnter(
          {
            x: rect.left + rect.width / 2,
            y: rect.bottom,
          },
          desc
        )
      }}
      onMouseLeave={onMouseLeave}
      className="flex items-center gap-3 px-5 py-3
                 bg-background border border-border rounded-lg
                 flex-shrink-0 min-w-max cursor-default
                 transition-transform duration-200 hover:scale-105"
    >
      <Image src={icon} alt={name} width={28} height={28} />
      <span className="text-sm font-semibold text-primary whitespace-nowrap">{name}</span>
    </div>
  )
}

export function About() {
  const [tooltip, setTooltip] = React.useState<{ pos: { x: number; y: number } | null; desc: string }>(
    { pos: null, desc: '' }
  );

  const handleMouseEnter = (pos: { x: number; y: number }, desc: string) => {
    setTooltip({ pos, desc });
  };

  const handleMouseLeave = () => {
    setTooltip({ pos: null, desc: '' });
  };

  const values = [
    { icon: Code, title: "Clean Code", description: "We write elegant, maintainable code that stands the test of time." },
    { icon: Zap, title: "Performance", description: "Optimized solutions ensuring speed and efficiency for every project." },
    { icon: Shield, title: "Security", description: "Robust security measures to protect your data and ensure peace of mind." },
    { icon: Users, title: "Collaboration", description: "Working closely with you to bring your vision to life, every step of the way." },
  ]

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              About <span className="text-primary">Us</span>
            </h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
              We are a team of passionate IT students dedicated to transforming innovative ideas into robust, scalable, and user-friendly applications. Our expertise spans across various technologies, allowing us to deliver comprehensive solutions tailored to your needs.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card
         key={index}
         className="
           p-6
           bg-card
           border-border
           h-full
           flex flex-col
           items-center
           justify-center
           text-center
           hover:bg-accent/50
           transition-colors
         "
       >
                  <div className="flex flex-col items-center justify-center text-center h-full">
                    <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                      <Icon size={24} />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">
                      {value.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </Card>
              )
            })}
          </div>

          <Card className="p-8 md:p-12 bg-accent border-border overflow-visible">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-foreground">Why Choose Us?</h3>
              <p className="text-muted-foreground mb-8">
                As IT developers, we bring fresh perspectives, cutting-edge knowledge, and genuine enthusiasm to every project. We're not just building for
                grades—we're building real solutions that make a difference.
                <br />
                Whether you need a web application, mobile app, or custom system, we have the skills and dedication to bring your vision to life.
              </p>

              <div className="relative">
                {/* Mask / viewport */}
                <div className="relative px-2 overflow-x-hidden overflow-y-visible no-scrollbar">
                  <div className="ticker">
                    <div className="ticker-track">
                      {techs.map((tech, i) => (
                        <TechItem
                          key={`a-${i}`}
                          {...tech}
                          onMouseEnter={handleMouseEnter}
                          onMouseLeave={handleMouseLeave}
                        />
                      ))}
                      {techs.map((tech, i) => (
                        <TechItem
                          key={`b-${i}`}
                          {...tech}
                          onMouseEnter={handleMouseEnter}
                          onMouseLeave={handleMouseLeave}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Global Tooltip */}
      {tooltip.pos && (
        <div
          className="fixed z-[9999] pointer-events-none
                     transform -translate-x-1/2
                     animate-in zoom-in-95 fade-in duration-150"
          style={{ left: tooltip.pos.x, top: tooltip.pos.y + 8 }}
        >
          <div
            className="bg-popover text-popover-foreground
                       text-xs px-3 py-1.5 rounded-md
                       border border-border shadow-md whitespace-nowrap"
          >
            {tooltip.desc}
          </div>
        </div>
      )}
    </section>
  )
}
