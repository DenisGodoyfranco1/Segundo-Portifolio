export function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="space-y-4 mb-12">
          <div className="flex items-center gap-4">
            <div className="h-px w-12 bg-primary" />
            <h2 className="text-sm font-medium text-primary uppercase tracking-wider">
              Sobre Mim
            </h2>
          </div>
          <h3 className="text-3xl md:text-4xl font-bold text-foreground">
            Desenvolvendo soluções com código, dados e automação
          </h3>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p className="text-lg">
            Sou Desenvolvedor de Software e Analista de Dados, com experiência em automação de processos, desenvolvimento
            de sistemas e análise de dados. Atuo na criação de soluções eficientes que otimizam rotinas, melhoram a tomada
            de decisão e geram valor real para os negócios.
          </p>

          <p>
            Tenho vivência em desenvolvimento web, integração de sistemas, web scraping e construção de dashboards.
            Trabalho principalmente com Python, utilizando bibliotecas como Pandas, além de frameworks como Django e
            React para desenvolver aplicações modernas, escaláveis e bem estruturadas.
          </p>

          <p>
            Possuo perfil proativo, boa comunicação e foco em aprendizado contínuo. Busco sempre aprimorar boas práticas
            de desenvolvimento, explorar novas tecnologias como Docker e AWS, e entregar soluções com qualidade,
            organização e visão de longo prazo.
          </p>
        </div>
      </div>
    </section>
  )
}
