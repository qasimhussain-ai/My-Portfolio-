"use client"

import { Code2, Brain, Network, Sparkles, Wrench, Database } from "lucide-react"
import { useEffect, useRef, useState } from "react"

interface SkillCategory {
  title: string
  skills: string[]
  icon: any
  gradient: string
}

const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    skills: ["Python", "NumPy", "Pandas", "Matplotlib", "Scikit-learn"],
    icon: Code2,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    title: "Machine Learning",
    skills: ["Data preprocessing", "Feature engineering", "Classification & regression", "Model evaluation"],
    icon: Brain,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Deep Learning",
    skills: ["Neural networks", "CNN", "RNN/LSTM", "PyTorch", "TensorFlow"],
    icon: Network,
    gradient: "from-orange-500 to-red-500",
  },
  {
    title: "Generative AI",
    skills: ["LLMs", "Prompt engineering", "Embeddings", "RAG", "Fine-tuning"],
    icon: Sparkles,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    title: "Tools & Infrastructure",
    skills: ["Jupyter", "Git/GitHub", "FastAPI", "Docker", "HuggingFace"],
    icon: Wrench,
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    title: "Databases & Vector DBs",
    skills: ["SQL", "Pinecone", "FAISS", "Chroma", "Vector search"],
    icon: Database,
    gradient: "from-indigo-500 to-purple-500",
  },
]

export default function Skills() {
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
    <section ref={sectionRef} id="skills" className="py-32 px-6 border-t border-border/5 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className={`mb-20 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Technical Skills</h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            Comprehensive toolkit for building robust machine learning systems and scalable AI applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div
                key={index}
                className={`group p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border/20 hover:border-transparent hover:bg-card/80 transition-all duration-700 relative overflow-hidden ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Gradient border on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl -z-10`} />
                <div className="absolute inset-[1px] bg-card rounded-xl -z-10" />

                {/* Icon with gradient */}
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${category.gradient} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-base font-semibold text-foreground mb-6 group-hover:text-primary transition-colors">
                  {category.title}
                </h3>

                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-muted-foreground flex items-start gap-3 group-hover:text-foreground transition-colors">
                      <span className={`bg-gradient-to-r ${category.gradient} bg-clip-text text-transparent flex-shrink-0 mt-1 font-bold`}>
                        ▸
                      </span>
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
