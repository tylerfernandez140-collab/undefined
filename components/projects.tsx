import { Card } from "./ui/card"
import { Badge } from "./ui/badge"
import { Button } from "./ui/button"
import { ExternalLink } from "lucide-react"

export function Projects() {
  const projects = [
    {
      name: "E-Commerce Platform",
      description:
        "Full-stack online shopping system with payment integration, inventory management, and admin dashboard",
      features: ["Payment Gateway", "Admin Panel", "Real-time Updates", "Responsive Design"],
      techStack: ["Next.js", "TypeScript", "PostgreSQL", "Stripe"],
      demoLink: "#",
      status: "Live",
    },
    {
      name: "Task Management System",
      description: "Collaborative project management tool with real-time updates and team collaboration features",
      features: ["Real-time Sync", "Team Collaboration", "File Uploads", "Notifications"],
      techStack: ["React", "Node.js", "Socket.io", "MongoDB"],
      demoLink: "#",
      status: "Live",
    },
    {
      name: "School Management System",
      description: "Comprehensive system for managing students, courses, grades, and administrative tasks",
      features: ["Student Portal", "Grade Management", "Attendance Tracking", "Reports"],
      techStack: ["Next.js", "Prisma", "MySQL", "TailwindCSS"],
      demoLink: "localhost:3000",
      status: "Development",
    },
    {
      name: "AI Chatbot Platform",
      description: "Intelligent chatbot system with natural language processing and custom training capabilities",
      features: ["NLP Integration", "Custom Training", "Multi-channel", "Analytics"],
      techStack: ["Python", "OpenAI", "FastAPI", "React"],
      demoLink: "#",
      status: "Live",
    },
    {
      name: "Inventory Tracking App",
      description: "Mobile-first inventory management with barcode scanning and real-time stock monitoring",
      features: ["Barcode Scanning", "Stock Alerts", "Reports", "Mobile App"],
      techStack: ["React Native", "Firebase", "Node.js", "Express"],
      demoLink: "localhost:8080",
      status: "Development",
    },
    {
      name: "Event Booking System",
      description: "Complete event management platform with ticketing, payments, and attendee management",
      features: ["Ticket Sales", "QR Codes", "Email Notifications", "Analytics"],
      techStack: ["Next.js", "Supabase", "Stripe", "Resend"],
      demoLink: "#",
      status: "Live",
    },
  ]

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Our <span className="text-primary">Projects</span>
            </h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
              A showcase of the systems we've built—from concept to deployment. Each project represents our commitment
              to quality and innovation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 transition-all group flex flex-col"
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.name}
                  </h3>
                  <Badge
                    variant={project.status === "Live" ? "default" : "secondary"}
                    className={project.status === "Live" ? "bg-primary text-primary-foreground" : ""}
                  >
                    {project.status}
                  </Badge>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">{project.description}</p>

                <div className="mb-4">
                  <div className="text-xs font-semibold text-foreground mb-2">Key Features:</div>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((feature, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-xs font-semibold text-foreground mb-2">Tech Stack:</div>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs font-mono">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 mt-auto">
                  {project.status === "Live" ? (
                    <Button size="sm" className="flex-1 group/btn bg-transparent" variant="outline">
                      <ExternalLink
                        size={14}
                        className="mr-2 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                      />
                      View Demo
                    </Button>
                  ) : (
                    <Button size="sm" className="flex-1 bg-transparent" variant="outline" disabled>
                      {project.demoLink}
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
