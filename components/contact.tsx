"use client"

import { Card } from "./ui/card"
import { Mail, MessageSquare } from "lucide-react"
import { Facebook, Instagram } from "lucide-react"

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-balance mb-6">
              Let's Build <span className="text-primary">Together</span>
            </h2>
            <p className="text-lg text-muted-foreground text-balance max-w-2xl mx-auto leading-relaxed">
              Have a project in mind? We'd love to hear from you. Fill out our AI-powered inquiry form or reach out
              through any of our social channels.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 mx-auto max-w-2xl items-stretch">
            <Card
              className="
                p-6
                bg-card
                border-border
                h-full
                flex flex-col
                items-center
                justify-center
                text-center
                hover:border-primary/50
                transition-colors
              "
            >
              <div className="flex flex-col items-center gap-2 flex-grow justify-center">
                <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 text-primary">
                  <Mail size={24} />
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-1 hidden md:block break-words">Email</h4>
                  <a
                    href="mailto:team@undefined.dev"
                    className="text-sm text-muted-foreground hover:text-primary transition-colors hidden md:block break-words"
                  >
                    team@undefined.dev
                  </a>
                  <span className="md:hidden text-xs text-primary animate-blink">Click Here</span>
                </div>
              </div>
            </Card>

            <Card
              className="
                p-6
                bg-card
                border-border
                h-full
                flex flex-col
                items-center
                justify-center
                text-center
                hover:border-primary/50
                transition-colors
              "
            >
              <div className="flex flex-col items-center gap-2 flex-grow justify-center">
                <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-lg bg-[#1877F2]/10 text-[#1877F2]">
                  <Facebook size={24} />
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-1 hidden md:block break-words">Facebook</h4>
                  <a
                    href="https://facebook.com/undefined"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-[#1877F2] transition-colors hidden md:block break-words"
                  >
                    @undefined
                  </a>
                  <span className="md:hidden text-xs text-[#1877F2] animate-blink">Click Here</span>
                </div>
              </div>
            </Card>

            <Card
              className="
                p-6
                bg-card
                border-border
                h-full
                flex flex-col
                items-center
                justify-center
                text-center
                hover:border-primary/50
                transition-colors
              "
            >
              <div className="flex flex-col items-center gap-2 flex-grow justify-center">
                <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-tr from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white">
                  <Instagram size={24} />
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-1 hidden md:block break-words">Instagram</h4>
                  <a
                    href="https://instagram.com/undefined"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-[#E4405F] transition-colors hidden md:block break-words"
                  >
                    @undefined
                  </a>
                  <span className="md:hidden text-xs text-[#E4405F] animate-blink">Click Here</span>
                </div>
              </div>
            </Card>

            <Card
              className="
                p-6
                bg-card
                border-border
                h-full
                flex flex-col
                items-center
                justify-center
                text-center
                hover:border-primary/50
                transition-colors
              "
            >
              <div className="flex flex-col items-center gap-2 flex-grow justify-center">
                <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-lg bg-black text-white">
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M9 12a1 1 0 1 0 2 0a1 1 0 0 0-2 0Zm4 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0Zm4 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0Z" />
                    <path
                      fillRule="evenodd"
                      d="M24 12c0 6.627-5.373 12-12 12S0 18.627 0 12S5.373 0 12 0s12 5.373 12 12Zm-4.441-3.506a17 17 0 0 0-4.177-1.297a.1.1 0 0 0-.107.05a11.8 11.8 0 0 0-.517 1.063a15.7 15.7 0 0 0-4.715 0a10.8 10.8 0 0 0-.525-1.063a.1.1 0 0 0-.107-.049c-1.445.249-2.84.688-4.177 1.297a.09.09 0 0 0-.042.036C1.556 11.905.595 15.188 1.046 18.421a.1.1 0 0 0 .039.072a18 18 0 0 0 5.4 2.728a.1.1 0 0 0 .11-.036a13 13 0 0 0 1.113-1.813a.1.1 0 0 0-.055-.139a11.8 11.8 0 0 1-1.69-.806a.1.1 0 0 1-.01-.167q.236-.174.459-.36a.1.1 0 0 1 .101-.014c3.543 1.618 7.379 1.618 10.872 0a.1.1 0 0 1 .102.013q.222.183.46.36a.1.1 0 0 1-.009.168c-.54.315-1.103.58-1.69.805a.1.1 0 0 0-.054.14a14.6 14.6 0 0 0 1.112 1.812a.1.1 0 0 0 .109.036a18 18 0 0 0 5.406-2.728a.1.1 0 0 0 .039-.071c.527-3.74-.887-6.99-3.749-9.877a.08.08 0 0 0-.042-.035Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="text-center">
                  <h4 className="font-semibold text-foreground mb-1 hidden md:block break-words">TikTok</h4>
                  <a
                    href="https://tiktok.com/@undefined"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden md:block break-words"
                  >
                    @undefined
                  </a>
                  <span className="md:hidden text-xs text-foreground animate-blink">Click Here</span>
                </div>
              </div>
            </Card>

            <div className="col-span-2 lg:col-span-4">
              <Card className="p-6 bg-primary/5 border-primary/20 w-full mx-auto">
                <p className="text-sm text-muted-foreground leading-relaxed text-center">
                  <span className="text-foreground font-semibold">Response Time:</span> We typically respond within 24
                  hours. For urgent inquiries, reach out via email for fastest response.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
