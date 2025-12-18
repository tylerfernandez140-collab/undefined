"use client"

import { Facebook, Instagram, Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="text-2xl font-mono font-bold text-foreground mb-4">{"</undefined>"}</div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4 max-w-md">
              Where undefined ideas become working systems. We're a team of three IT developers passionate about building
              professional, scalable solutions.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/undefined"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-[#1877F2] hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://instagram.com/undefined"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-gradient-to-tr hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#F77737] hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://tiktok.com/@undefined"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-muted hover:bg-black hover:text-white transition-colors"
                aria-label="TikTok"
              >
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                  <path d="M9 12a1 1 0 1 0 2 0a1 1 0 0 0-2 0Zm4 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0Zm4 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0Z" />
                  <path
                    fillRule="evenodd"
                    d="M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12S5.373 0 12 0s12 5.373 12 12Zm-4.441-3.506a17 17 0 0 0-4.177-1.297a.1.1 0 0 0-.107.05a11.8 11.8 0 0 0-.517 1.063a15.7 15.7 0 0 0-4.715 0a10.8 10.8 0 0 0-.525-1.063a.1.1 0 0 0-.107-.049c-1.445.249-2.84.688-4.177 1.297a.09.09 0 0 0-.042.036C1.556 11.905.595 15.188 1.046 18.421a.1.1 0 0 0 .039.072a18 18 0 0 0 5.4 2.728a.1.1 0 0 0 .11-.036a13 13 0 0 0 1.113-1.813a.1.1 0 0 0-.055-.139a11.8 11.8 0 0 1-1.69-.806a.1.1 0 0 1-.01-.167q.236-.174.459-.36a.1.1 0 0 1 .101-.014c3.543 1.618 7.379 1.618 10.872 0a.1.1 0 0 1 .102.013q.222.183.46.36a.1.1 0 0 1-.009.168c-.54.315-1.103.58-1.69.805a.1.1 0 0 0-.054.14a14.6 14.6 0 0 0 1.112 1.812a.1.1 0 0 0 .109.036a18 18 0 0 0 5.406-2.728a.1.1 0 0 0 .039-.071c.527-3.74-.887-6.99-3.749-9.877a.08.08 0 0 0-.042-.035Z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="mailto:team@undefined.dev"
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById("about")
                    element?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById("projects")
                    element?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const element = document.getElementById("contact")
                    element?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Web Development</li>
              <li>Mobile Apps</li>
              <li>System Design</li>
              <li>Database Solutions</li>
              <li>API Development</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} <span className="font-mono">{"</undefined>"}</span>. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  )
}
