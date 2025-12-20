"use client"

import { useEffect, useRef, useState } from "react"
import { GraduationCap, FileText } from "lucide-react"

export default function Education() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="education" className="py-32 px-6 border-t border-border/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-l from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className={`mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Education</h2>
        </div>

        <div className={`group p-8 rounded-xl border border-border/20 bg-card/50 backdrop-blur-sm hover:border-transparent transition-all duration-700 delay-100 relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Gradient border on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl -z-10" />
          <div className="absolute inset-[1px] bg-card rounded-xl -z-10" />

          {/* Icon */}
          <div className="inline-flex p-3 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 mb-4 group-hover:scale-110 transition-transform duration-300">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">BS Computer Science</h3>
              <p className="text-base text-primary font-medium mt-3">Government College University Faisalabad</p>
            </div>
            <span className="text-sm font-medium text-muted-foreground whitespace-nowrap">2023–2027</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors mb-6">
            Pursuing a comprehensive computer science degree with focus on data structures, algorithms, software
            engineering, and artificial intelligence.
          </p>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="/certificate.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              <FileText className="w-4 h-4" />
              View Certificate
            </a>
            <a
              href="/codealpha-certificate.jpg"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
            >
              <FileText className="w-4 h-4" />
              CodeAlpha Certificate
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
