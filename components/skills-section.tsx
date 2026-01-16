import { Card, CardContent } from "@/components/ui/card"
import { Code2, Database, Cloud, Bot, GitBranch, BarChart3 } from "lucide-react"

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "SQL", "R"],
  },
  {
    title: "Frameworks & Tools",
    icon: BarChart3,
    skills: ["Django", "React", "Pandas", "Power BI"],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: ["AWS", "Docker", "Linux"],
  },
  {
    title: "Automation",
    icon: Bot,
    skills: ["RPA", "Web Scraping", "ETL Pipelines"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Version Control",
    icon: GitBranch,
    skills: ["Git", "GitHub", "CI/CD"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6 bg-card/30">
      <div className="container mx-auto">
        <div className="space-y-4 mb-12 text-center">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-primary" />
            <h2 className="text-sm font-medium text-primary uppercase tracking-wider">Skills & Technologies</h2>
            <div className="h-px w-12 bg-primary" />
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">Com o que eu trabalho</h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <Card
              key={category.title}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <category.icon className="h-6 w-6" />
                  </div>
                  <h4 className="font-semibold text-foreground">{category.title}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span key={skill} className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
