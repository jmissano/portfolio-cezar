import { useState } from "react";
import { Menu, X, MessageCircle, ChevronRight } from "lucide-react";

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const projects = [
    {
      id: 1,
      image: "/site-bravo-design-02.gif",
      title: "Social Media Design",
      category: "Branding",
    },
    {
      id: 2,
      image: "/site-bravo-design-03.gif",
      title: "Event Design",
      category: "Design Gráfico",
    },
    {
      id: 3,
      image: "/site-bravo-design-09.gif",
      title: "Marketing Material",
      category: "Design Gráfico",
    },
  ];

  const processSteps = [
    {
      title: "Processo Inicial",
      description: "Captar o Briefing para Criar o Projeto.",
      active: false,
    },
    {
      title: "Produção",
      description: "Criatividade e foco nos detalhes",
      active: false,
    },
    {
      title: "Apresentação",
      description: "Apresentamos a proposta para a sua Análise e Feedback",
      active: false,
    },
    {
      title: "Alterações",
      description: "Ajustes para alinhar o design às suas expectativas",
      active: false,
    },
    {
      title: "Projeto Entregue",
      description: "Entregamos o trabalho final em formatos prontos",
      active: true,
    },
  ];

  const whatsappNumber = "5579996131025";
  const whatsappMessage = encodeURIComponent(
    "Olá! Tenho interesse nos serviços de web design."
  );

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`,
      "_blank"
    );
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <nav className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <img
                src="/logocezarnovo.png"
                alt="Bravo Design"
                className="h-16 w-auto"
              />
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className="text-slate-300 hover:text-white transition-colors duration-200 font-medium"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="text-slate-300 hover:text-white transition-colors duration-200 font-medium"
              >
                Portfólio
              </button>
              <button
                onClick={() => scrollToSection("processo")}
                className="text-slate-300 hover:text-white transition-colors duration-200 font-medium"
              >
                Processo
              </button>
              <button
                onClick={() => scrollToSection("planos")}
                className="text-slate-300 hover:text-white transition-colors duration-200 font-medium"
              >
                Planos
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="text-slate-300 hover:text-white transition-colors duration-200 font-medium"
              >
                Sobre
              </button>
              <button
                onClick={handleWhatsAppClick}
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-2.5 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-blue-500/30"
              >
                <MessageCircle className="w-5 h-5" />
                Tenho Interesse
              </button>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-300 hover:text-white"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/98 border-t border-slate-700/50">
            <div className="px-4 pt-2 pb-4 space-y-2">
              <button
                onClick={() => scrollToSection("home")}
                className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
              >
                Portfólio
              </button>
              <button
                onClick={() => scrollToSection("processo")}
                className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
              >
                Processo
              </button>
              <button
                onClick={() => scrollToSection("planos")}
                className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
              >
                Planos
              </button>
              <button
                onClick={() => scrollToSection("sobre")}
                className="block w-full text-left px-4 py-3 text-slate-300 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors"
              >
                Sobre
              </button>
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white px-4 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 mt-2"
              >
                <MessageCircle className="w-5 h-5" />
                Tenho Interesse
              </button>
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="bg-blue-600/10 text-blue-400 px-4 py-2 rounded-full text-sm font-semibold border border-blue-500/20">
                  Web Designer Profissional
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Transforme suas
                <span className="block bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  ideias em design
                </span>
              </h1>
              <p className="text-xl text-slate-400 leading-relaxed">
                Especializado na criação de designs gráficos impactantes,
                logotipos memoráveis e artes para social media que elevam marcas
                e conectam com o público.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button
                  onClick={() =>
                    window.open("https://www.behance.net/cezarbravo", "_blank")
                  }
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 flex items-center gap-2 shadow-xl shadow-blue-500/30"
                >
                  <MessageCircle className="w-5 h-5" />
                  Portfólio Completo
                  <ChevronRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scrollToSection("portfolio")}
                  className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 border border-slate-700"
                >
                  Ver Trabalhos
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl blur-3xl opacity-20"></div>
              <img
                src="/site-bravo-design-01.gif"
                alt="Portfolio Preview"
                className="relative rounded-2xl shadow-2xl border border-slate-700/50"
              />
            </div>
          </div>
        </div>
      </section>

      <section
        id="portfolio"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Portfólio
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Confira alguns dos projetos desenvolvidos com criatividade e
              profissionalismo
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group relative bg-slate-800/50 rounded-xl overflow-hidden border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <span className="text-blue-400 text-sm font-semibold">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mt-2">
                    {project.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="processo" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
            O processo é <span className="font-extrabold">simples!</span>
          </h2>

          <div className="mt-16 relative">
            <div
              className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-700"
              style={{ marginTop: "-140px" }}
            >
              <div className="absolute top-1/2 transform -translate-y-1/2 left-0 right-0 flex justify-between px-16">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-4 h-4 rounded-full bg-cyan-400"
                  ></div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {processSteps.map((step, index) => (
                <div
                  key={index}
                  className={`${
                    step.active
                      ? "bg-gradient-to-br from-cyan-500 to-blue-600"
                      : "bg-white"
                  } rounded-2xl p-6 shadow-xl transition-all duration-300 hover:transform hover:scale-105 min-h-[240px] flex flex-col justify-between`}
                >
                  <div>
                    <h3
                      className={`text-xl font-bold mb-3 ${
                        step.active ? "text-white" : "text-slate-900"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        step.active ? "text-white" : "text-slate-700"
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="planos"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50"
      >
        <div className="max-w-5xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 tracking-widest text-slate-300 uppercase text-sm md:text-base">
            Melhores Planos
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-pink-500 to-orange-500 bg-clip-text text-transparent">
              PLANOS BRAVO
            </span>{" "}
            <span className="text-white">DESIGN</span>
          </h3>

          <div className="space-y-6">
            {[
              { name: "BRAVO GO", price: "R$34,99" },
              { name: "BRAVO LITE", price: "R$79,99" },
              { name: "BRAVO ESSENCIAL", price: "R$129,99" },
              { name: "BRAVO MASTER", price: "R$219,99" },
              { name: "BRAVO INFINITY", price: "R$329,99" },
            ].map((plan, index) => (
              <div
                key={index}
                className="bg-[#0d101b]/90 backdrop-blur-sm rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all duration-300 hover:transform hover:scale-[1.02]"
              >
                <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                  <h4 className="text-2xl md:text-3xl font-extrabold text-white w-full md:w-1/3 tracking-tight">
                    {plan.name}
                  </h4>
                  <div className="flex-1 h-[2px] bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full hidden md:block"></div>
                  <div className="text-right">
                    <span className="text-3xl md:text-4xl font-extrabold text-white">
                      {plan.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center mt-12">
            <button
              onClick={handleWhatsAppClick}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 flex items-center gap-2 shadow-xl shadow-blue-500/30"
            >
              <MessageCircle className="w-5 h-5" />
              Falar com Bravo Designer
            </button>
          </div>
        </div>
      </section>

      <section id="sobre" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/site-bravo-design-05.gif"
                alt="Sobre"
                className="rounded-2xl shadow-2xl border border-slate-700/50"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-white">
                Quem somos?
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                Somos uma empresa de designer gráfico apaixonados por
                transformar ideias em impacto visual. Especializados na criação
                de flyers, logotipos e artes para social media, nosso objetivo é
                ajudar marcas a se conectarem com seus públicos de forma
                autêntica e memorável.
              </p>
              <div className="relative pt-4">
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50">
                    <h3 className="text-3xl font-bold text-blue-400 mb-2">
                      1000+
                    </h3>
                    <p className="text-slate-400">Projetos Entregues</p>
                  </div>
                  <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50">
                    <h3 className="text-3xl font-bold text-blue-400 mb-2">
                      100%
                    </h3>
                    <p className="text-slate-400">Satisfação</p>
                  </div>
                </div>
                <div className="flex justify-center mt-4">
                  <button
                    onClick={handleWhatsAppClick}
                    className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 flex items-center gap-2 shadow-xl shadow-blue-500/30 relative z-10"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Vamos Conversar!
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-slate-900/80 border-t border-slate-700/50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <img
            src="/logocezarnovo.png"
            alt="Bravo Design"
            className="h-16 w-auto mx-auto mb-6"
          />
          <p className="text-slate-400 mb-2">@bravodesignse</p>
          <p className="text-slate-500 text-sm">
            © 2025 Bravo Design. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      <button
        onClick={handleWhatsAppClick}
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl transition-all duration-200 transform hover:scale-110 z-50 animate-pulse"
        aria-label="WhatsApp"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}

export default App;
