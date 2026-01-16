const tools = [
  { name: "Python", icon: "🐍" },
  { name: "AWS", icon: "☁️" },
  { name: "Docker", icon: "🐳" },
  { name: "Linux", icon: "🐧" },
  { name: "GitHub", icon: "🔗" },
  { name: "Power BI", icon: "📊" },
  { name: "Django", icon: "🎯" },
  { name: "React", icon: "⚛️" },
  { name: "MySQL", icon: "🗄️" },
  { name: "Pandas", icon: "🐼" },
]

export function ToolsSection() {
  return (
    <section className="py-16 px-6 border-y border-border">
      <div className="container mx-auto">
        <p className="text-center text-sm text-muted-foreground mb-8 uppercase tracking-wider">
          Technologies & Tools I Use Daily
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {tools.map((tool) => (
            <div key={tool.name} className="flex flex-col items-center gap-2 group cursor-default">
              <div className="text-3xl grayscale group-hover:grayscale-0 transition-all duration-300">{tool.icon}</div>
              <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
