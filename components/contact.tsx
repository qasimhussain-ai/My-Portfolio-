"use client"

import { Mail, Github, Linkedin, Twitter, Send, Loader2 } from "lucide-react"
import { useState, FormEvent } from "react"

export default function Contact() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const contactLinks = [
    {
      label: "Email",
      value: "qasim.ai.dev@gmail.com",
      href: "mailto:qasim.ai.dev@gmail.com",
      icon: Mail,
      color: "from-blue-500 to-cyan-500",
      hoverColor: "hover:shadow-blue-500/50",
    },
    {
      label: "GitHub",
      value: "github.com/qasimhussain-ai",
      href: "https://github.com/qasimhussain-ai",
      icon: Github,
      color: "from-gray-700 to-gray-900",
      hoverColor: "hover:shadow-gray-500/50",
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/qasim",
      href: "https://www.linkedin.com/in/qasim-hussain-268203397?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      icon: Linkedin,
      color: "from-blue-600 to-blue-800",
      hoverColor: "hover:shadow-blue-600/50",
    },
    {
      label: "Twitter",
      value: "@qasim_ai",
      href: "https://x.com/ranaqqasim?s=09",
      icon: Twitter,
      color: "from-sky-400 to-blue-500",
      hoverColor: "hover:shadow-sky-400/50",
    },
  ]

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus("success")
        setFormData({ name: "", email: "", message: "" })
      } else {
        setSubmitStatus("error")
      }
    } catch (error) {
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-32 px-6 border-t border-border/5 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5 pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
            Get In Touch
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Open to discussing new projects and opportunities in AI and machine learning.
          </p>
        </div>

        {/* Contact Form */}
        <div className="mb-16">
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-card/50 border border-border/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-card/50 border border-border/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all"
                  placeholder="your.email@example.com"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={6}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-card/50 border border-border/30 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all resize-none"
                placeholder="Tell me about your project or inquiry..."
              />
            </div>

            {submitStatus === "success" && (
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/30 text-green-600 dark:text-green-400 text-sm">
                ✓ Message sent successfully! I'll get back to you soon.
              </div>
            )}

            {submitStatus === "error" && (
              <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-sm">
                ✗ Failed to send message. Please try again or email me directly.
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-8 py-4 bg-gradient-to-r from-primary to-blue-600 text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Social Links */}
        <div className="mb-16">
          <p className="text-center text-sm text-muted-foreground mb-8">Or connect with me on</p>
          <div className="flex justify-center items-center gap-6">
            {contactLinks.map((link, index) => {
              const Icon = link.icon
              return (
                <div key={index} className="relative group">
                  <a
                    href={link.href}
                    target={link.label !== "Email" ? "_blank" : undefined}
                    rel={link.label !== "Email" ? "noopener noreferrer" : undefined}
                    aria-label={link.label}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    className={`
                      relative flex items-center justify-center
                      w-12 h-12 md:w-14 md:h-14
                      rounded-full
                      bg-gradient-to-br ${link.color}
                      transition-all duration-500 ease-out
                      hover:scale-110 hover:rotate-6
                      shadow-lg ${link.hoverColor}
                      focus:outline-none focus:ring-4 focus:ring-primary/40
                      before:absolute before:inset-0 before:rounded-full
                      before:bg-gradient-to-br before:${link.color}
                      before:opacity-0 before:blur-xl
                      hover:before:opacity-70 before:transition-opacity before:duration-500
                    `}
                  >
                    <Icon className="w-5 h-5 md:w-6 md:h-6 text-white relative z-10" />
                  </a>

                  {/* Tooltip */}
                  <div
                    className={`
                      absolute left-1/2 -translate-x-1/2 bottom-full mb-3
                      px-4 py-2 rounded-lg
                      bg-gray-900/95 backdrop-blur-sm
                      border border-white/10
                      shadow-xl
                      transition-all duration-300
                      pointer-events-none
                      ${hoveredIndex === index ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'}
                    `}
                  >
                    <div className="text-center whitespace-nowrap">
                      <p className="text-xs font-semibold text-white/90 mb-0.5">{link.label}</p>
                      <p className="text-xs text-white/70">{link.value}</p>
                    </div>
                    {/* Tooltip arrow */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-gray-900/95" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="pt-8 border-t border-border/5 text-center">
          <p className="text-xs text-muted-foreground">© 2025 Qasim Hussain. Crafted with Next.js and Tailwind CSS.</p>
        </div>
      </div>
    </section>
  )
}
