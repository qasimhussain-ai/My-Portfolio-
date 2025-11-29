"use client"

import { useEffect, useRef, useState } from "react"

export default function About() {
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
    <section ref={sectionRef} id="about" className="py-32 px-6 border-t border-border/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className={`mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">About</h2>
        </div>

        <div className="space-y-8 text-base md:text-lg leading-relaxed text-muted-foreground">
          <p className={`transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            I'm Qasim Hussain, an AI and Machine Learning engineer passionate about building intelligent systems that
            solve real-world problems. With hands-on experience in Python, data science, and cutting-edge ML
            architectures, I specialize in transforming complex data into actionable insights.
          </p>
          <p className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            My expertise spans classification models, deep neural networks, and advanced generative AI applications. I'm
            particularly focused on leveraging embeddings, retrieval-augmented generation, and fine-tuning techniques to
            create powerful, production-ready AI solutions.
          </p>
          <p className={`transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            I believe in writing clean, maintainable code and following best practices in model development, deployment,
            and optimization. Currently exploring the intersection of advanced NLP and practical AI applications.
          </p>
        </div>
      </div>
    </section>
  )
}
