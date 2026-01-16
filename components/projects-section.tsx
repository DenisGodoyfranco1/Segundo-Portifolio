import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Spreadsheet Automation",
    description:
      "Projeto de automação para manipulação e processamento de planilhas, com foco em organização, padronização e otimização de dados. \
       O sistema realiza leitura, tratamento, validação e geração automática de arquivos, reduzindo erros manuais e aumentando a produtividade em rotinas administrativas e operacionais.",
    image: "/speadsheet.jpg",
    technologies: ["Python", "OpenPyXL", "Pandas", "Automação", "Excel"],
    github: "https://github.com/DenisGodoyfranco1/spreadsheet-automation",
    
  },
  {
    title: "Automação para WhatsApp",
    description:
      "Aplicação desenvolvida para automatizar o envio de mensagens e interações no WhatsApp Web. \
       O projeto simula ações do usuário por meio de automação web, permitindo disparos controlados, \
       testes automatizados e integração com fluxos internos, otimizando processos de comunicação e atendimento.",
    image: "/automacao-whatsapp.jpg",
    technologies: ["Python", "Selenium", "Automação Web"],
    github: "https://github.com/DenisGodoyfranco1/automation-for-whatsaap",
  },
  {
    title: "Projeto de Análise de Dados Empresariais",
    description:
      "Projeto desenvolvido para uma empresa com o objetivo de analisar de forma precisa sua performance financeira. \
       Realiza tratamento de dados, geração de indicadores e visualização gráfica, permitindo identificar padrões de faturamento, \
       oportunidades de melhoria e apoiar a tomada de decisão baseada em dados.",
    image: "/analisededados.jpg",
    technologies: ["Python", "Pandas", "Matplotlib / Seaborn", "Análise de Dados"],
    github: "#",
  },
  {
    title: "Projeto Tear – Automação de Migração de Documentos",
    description:
      "Projeto corporativo de automação responsável pela migração de documentos Word para um sistema web interno da empresa. \
       A automação acessava o portal corporativo, realizava autenticação, navegação e upload dos arquivos automaticamente. \
       Utilizou Selenium para controle do navegador e PyAutoGUI para interação com aplicações desktop, garantindo alta eficiência, \
       redução de retrabalho e ganho significativo de tempo operacional.",
    image: "/projeto-tear.jpg",
    technologies: ["Python", "Selenium", "Scrapy", "PyAutoGUI", "Automação de Processos (RPA)"],
    github: "#",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="container mx-auto">
        <div className="space-y-4 mb-12">
          <div className="flex items-center gap-4">
            <div className="h-px w-12 bg-primary" />
            <h2 className="text-sm font-medium text-primary uppercase tracking-wider">Projects</h2>
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">Trabalho em destaque</h3>
          <p className="text-muted-foreground max-w-2xl">
          Uma seleção de projetos que demonstram minha experiência em desenvolvimento de software, análise de dados e automação.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card
              key={project.title}
              className="bg-card border-border overflow-hidden group hover:border-primary/50 transition-all duration-300"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <h4 className="text-xl font-semibold text-foreground">{project.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 text-xs bg-primary/10 text-primary rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 pt-2">
                  <Button asChild variant="outline" size="sm">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
