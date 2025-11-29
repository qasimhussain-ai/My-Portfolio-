"use client"

import { ExternalLink, Github } from "lucide-react"
import { useEffect, useRef, useState } from "react"

interface Project {
  title: string
  description: string
  tech: string[]
  gradient: string
  repoUrls?: { name: string; url: string }[]
}

const projects: Project[] = [
  {
    title: "ML Classification Model",
    description:
      "Complete ML pipeline with data preprocessing, feature engineering, model training, and comprehensive visualizations using scikit-learn.",
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    gradient: "from-blue-500 to-cyan-500",
    repoUrls: [
      { name: "Numpy Library", url: "https://github.com/qasimhussain-ai/Numpy_Library.git" },
      { name: "Pandas Library", url: "https://github.com/qasimhussain-ai/Pandas_Library.git" },
      { name: "Matplotlib/Seaborn/Cufflinks", url: "https://github.com/qasimhussain-ai/Matplotlib_seabron_cufflinks.git" },
    ],
  },
  {
    title: "Deep Learning Image Classifier",
    description:
      "CNN-based image classifier built with PyTorch featuring data augmentation, custom training loops, and detailed accuracy analysis.",
    tech: ["PyTorch", "Computer Vision", "CNN", "Python"],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "RAG Document Assistant",
    description:
      "Production-ready generative AI system using embeddings, semantic search, vector databases, and FastAPI for intelligent document understanding.",
    tech: ["LLMs", "FastAPI", "Vector DB", "Python"],
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "AI Chatbot with Prompt Engineering",
    description:
      "Advanced conversational chatbot with sophisticated prompt engineering, error handling, streaming output, and modern LLM integration.",
    tech: ["OpenAI API", "Prompt Engineering", "Python", "FastAPI"],
    gradient: "from-green-500 to-emerald-500",
  },
]

export default function Projects() {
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
    <section ref={sectionRef} id="projects" className="py-32 px-6 border-t border-border/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`mb-20 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Featured Projects</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Recent work demonstrating expertise in machine learning, deep learning, and generative AI.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group p-8 rounded-xl border border-border/20 bg-card/50 backdrop-blur-sm hover:border-transparent transition-all duration-700 relative overflow-hidden hover:scale-[1.02] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
            >
              {/* Gradient background on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

              {/* Gradient accent bar */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${project.gradient} opacity-80 group-hover:opacity-100 transition-opacity`}>
                    <Github className="w-5 h-5 text-white" />
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-6 group-hover:text-foreground transition-colors">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className={`px-3 py-1 bg-gradient-to-r ${project.gradient} bg-opacity-10 text-foreground rounded-full text-xs font-medium border border-border/20 group-hover:border-transparent group-hover:bg-opacity-20 transition-all`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {project.repoUrls && project.repoUrls.length > 0 ? (
                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                      Project Repositories
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {project.repoUrls.slice(0, 2).map((repo, repoIndex) => (
                        <a
                          key={repoIndex}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`relative px-4 py-3 bg-card/80 backdrop-blur-sm border-2 border-border/30 rounded-xl font-medium text-xs hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex items-center justify-between group/repo focus:outline-none focus:ring-2 focus:ring-primary/40 hover:scale-[1.02] hover:border-primary/50 overflow-hidden`}
                        >
                          {/* Gradient overlay on hover */}
                          <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover/repo:opacity-[0.08] transition-opacity duration-300`} />

                          <div className="flex items-center gap-2 relative z-10">
                            <div className={`p-1.5 rounded-lg bg-gradient-to-br ${project.gradient} opacity-90 group-hover/repo:opacity-100 transition-all duration-300 group-hover/repo:scale-110`}>
                              <Github className="w-3.5 h-3.5 text-white" />
                            </div>
                            <span className="text-foreground group-hover/repo:text-primary transition-colors font-semibold">
                              {repo.name}
                            </span>
                          </div>

                          <ExternalLink className="w-3.5 h-3.5 text-muted-foreground group-hover/repo:text-primary group-hover/repo:translate-x-1 transition-all relative z-10" />
                        </a>
                      ))}
                    </div>
                    {project.repoUrls.length > 2 && (
                      <div className="grid gap-3">
                        {project.repoUrls.slice(2).map((repo, repoIndex) => (
                          <a
                            key={repoIndex + 2}
                            href={repo.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`relative px-5 py-4 bg-card/80 backdrop-blur-sm border-2 border-border/30 rounded-xl font-medium text-sm hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 flex items-center justify-between group/repo focus:outline-none focus:ring-2 focus:ring-primary/40 hover:scale-[1.02] hover:border-primary/50 overflow-hidden`}
                          >
                            {/* Gradient overlay on hover */}
                            <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover/repo:opacity-[0.08] transition-opacity duration-300`} />

                            <div className="flex items-center gap-3 relative z-10">
                              <div className={`p-2 rounded-lg bg-gradient-to-br ${project.gradient} opacity-90 group-hover/repo:opacity-100 transition-all duration-300 group-hover/repo:scale-110`}>
                                <Github className="w-4 h-4 text-white" />
                              </div>
                              <span className="text-foreground group-hover/repo:text-primary transition-colors font-semibold">
                                {repo.name}
                              </span>
                            </div>

                            <ExternalLink className="w-4 h-4 text-muted-foreground group-hover/repo:text-primary group-hover/repo:translate-x-1 transition-all relative z-10" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <button className={`w-full px-4 py-3 bg-gradient-to-r ${project.gradient} text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary/40 group-hover:scale-105 opacity-50 cursor-not-allowed`} disabled>
                    Coming Soon
                    <ExternalLink className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
