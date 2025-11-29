"use client"

import Image from "next/image"
import { ArrowRight, Download, Sparkles } from "lucide-react"

export default function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-32 pb-20 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-blue-500/5 to-purple-500/10 animate-gradient-shift pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(79,70,229,0.1),transparent_50%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 lg:gap-32 items-center">
          <div className="flex justify-center lg:justify-end order-2 lg:order-1">
            <div className="relative w-full max-w-sm group">
              {/* Floating animation wrapper */}
              <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-primary/20 to-blue-500/20 border border-border/20 shadow-2xl hover:shadow-primary/20 transition-all duration-500 animate-float">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <Image
                  src="/images/profile-headshot.png"
                  alt="Qasim Hussain - AI & ML Engineer"
                  width={500}
                  height={600}
                  priority
                  className="w-full h-auto object-cover object-center relative z-10"
                  quality={95}
                />
              </div>
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-blue-500/20 rounded-2xl blur-2xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 -z-10" />
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4 animate-fade-in">
                <Sparkles className="w-4 h-4" />
                <span>AI & ML Specialist</span>
              </div>
              <h1 className="text-6xl md:text-7xl lg:text-7xl font-bold tracking-tight bg-gradient-to-r from-foreground via-foreground to-foreground/70 bg-clip-text text-transparent animate-fade-in-up">
                I'm Qasim Hussain
              </h1>
              <p className="text-lg md:text-xl font-medium bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent animate-fade-in-up animation-delay-100">
                AI & Machine Learning Engineer
              </p>
            </div>

            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl animate-fade-in-up animation-delay-200">
              Building intelligent systems and generative AI solutions. Specialized in machine learning, deep learning,
              and modern AI applications.
            </p>

            <div className="flex flex-wrap gap-4 pt-4 animate-fade-in-up animation-delay-300">
              <button
                onClick={scrollToProjects}
                className="group px-8 py-3 bg-gradient-to-r from-primary to-blue-600 text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-primary/25 hover:scale-105 transition-all duration-300 flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="/cv/Qasim-Hussain-CV.pdf"
                download="Qasim-Hussain-CV.pdf"
                className="px-8 py-3 bg-card/50 backdrop-blur-sm text-foreground rounded-lg font-medium text-sm border border-border/30 hover:border-primary/50 hover:bg-card/80 hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary/40 flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download CV
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-primary/50 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  )
}
