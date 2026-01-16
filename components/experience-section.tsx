const experiences = [
  {
    period: "Mar 2025 — Atual",
    title: "Desenvolvedor de Software Freelancer & Analista de Dados",
    company: "Freelancer",
    description:
      "Desenvolvimento de soluções de automação, pipelines de dados, dashboards e sistemas web para diferentes clientes. Foco em otimização de processos, extração de dados, integração de sistemas e soluções escaláveis utilizando Python e tecnologias modernas.",
    technologies: [
      "Python",
      "Pandas",
      "SQL",
      "Docker",
      "AWS",
      "Django",
      "React",
      "Git",
      "Linux"
    ],
  },
  {
    period: "Mar 2024 — Fev 2025",
    title: "Desenvolvedor Python Júnior & Analista de Dados",
    company: "Tear Soluções",
    description:
      "Atuação em projetos de automação, análise de dados, fluxos de RPA, web scraping e desenvolvimento de sistemas. Criação de ferramentas internas para otimização de processos operacionais, desenvolvimento de dashboards e implementação de soluções utilizando Python e bancos de dados.",
    technologies: [
      "Python",
      "Pandas",
      "SQL (MySQL)",
      "Power BI",
      "Django",
      "RPA",
      "Web Scraping",
      "Git",
      "Linux"
    ],
  },
  {
    period: "2023 — Atual",
    title: "Estudante de Engenharia de Software",
    company: "Uninter",
    description:
      "Graduação em Engenharia de Software com foco em fundamentos de programação, arquitetura de sistemas, bancos de dados, boas práticas de desenvolvimento e evolução contínua por meio de projetos acadêmicos e pessoais.",
    technologies: [
      "Python",
      "JavaScript",
      "SQL",
      "Algoritmos",
      "Arquitetura de Software",
      "Git"
    ],
  },
  
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 bg-card/30">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-4 mb-12">
          <div className="flex items-center gap-4">
            <div className="h-px w-12 bg-primary" />
            <h2 className="text-sm font-medium text-primary uppercase tracking-wider">Experience</h2>
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">Professional Journey</h3>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div key={index} className="group">
              <div className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-8">
                <div className="text-sm text-muted-foreground font-medium">{exp.period}</div>
                <div className="space-y-3 pb-8 border-b border-border group-last:border-0">
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{exp.title}</h4>
                    <p className="text-primary">{exp.company}</p>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{exp.description}</p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {exp.technologies.map((tech) => (
                      <span key={tech} className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
