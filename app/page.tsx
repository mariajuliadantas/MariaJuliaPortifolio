"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  ChevronDown,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Code,
  Palette,
  Smartphone,
  Globe,
  Database,
  Brain,
  Download,
  Award,
  Sun,
  Moon,
} from "lucide-react"


const projects = [
  {
    id: 1,
    title: "Cultiva Fácil",
    description: "Aplicação web para auxiliar pequenos agricultores no gerenciamento e monitoramento eficiente de suas culturas",
    image: "/modern-ecommerce-website.png",
    tags: ["React", "Node.js", "PostgreSQL", "APIs Meteorológicas", "Chatbot AI"],
    category: "Web Development",
    details:
      "Plataforma completa para gestão agrícola, permitindo monitoramento do ciclo de plantio, controle de recursos, geração de relatórios detalhados e alertas inteligentes. Inclui integração com previsão do tempo, fases da lua e chatbot assistente 'Bento' para suporte ao agricultor.",
    githubUrl: "https://github.com/MatheusMV05/Projetos-2---G1", 
  },
  {
    id: 2,
    title: "CUIDA",
    description: "Software desenvolvido em Django para otimizar a gestão hospitalar em hospitais públicos, facilitando a administração de pacientes e organização de dados.",
    image: "/fitness-app-interface.png",
    tags: ["Django", "Python", "HTML", "CSS", "JavaScript", "PostgreSQL", "Azure", "Cypress"],
    category: "Web Development",
    details:
      "Sistema completo para gestão hospitalar, com interface intuitiva para diferentes profissionais de saúde. Permite cadastro de pacientes, médicos e atendentes, agendamento de consultas, geração de relatórios e backup automático de dados. Desenvolvido como projeto acadêmico na disciplina de Fundamentos de Desenvolvimento de Software - CESAR School 2024.2.",
    
    githubUrl: "https://github.com/Jeraross/CUIDA", 
  },
  {
    id: 3,
    title: "Brasfi",
    description: "Site institucional da Brasfi, com frontend em React + TypeScript e backend em Spring Boot, com banco PostgreSQL.",
    image: "/analytics-dashboard-charts.png",
    tags: ["React", "TypeScript", "Spring Boot", "Java", "PostgreSQL", "Vite", "Maven"],
    category: "Web Development",
    details:
      "Plataforma institucional completa, com frontend moderno em React + TypeScript e backend robusto em Spring Boot. Permite a gestão de páginas, conteúdos e serviços, mantendo persistência em banco de dados PostgreSQL. Projeto estruturado para desenvolvimento escalável, com build tools Vite e Maven e organização clara entre frontend e backend.",
    githubUrl: "https://github.com/MatheusMV05/projetos3g2", 
  },
  {
    id: 4,
    title: "Jogo da Barbie",
    description: "Jogo investigativo feito em C com Raylib, onde o jogador assume o papel de detetive para descobrir o admirador secreto da Barbie com pistas geradas por IA.",
    image: "/business-management-system.png",
    tags: ["C", "Raylib", "IA", "Gemini API", "Game Development"],
    category: "Game Development",
    details:
      "Sistema completo de gestão empresarial com módulos de vendas, estoque, financeiro e RH. Arquitetura microserviços e interface moderna.",
     
    githubUrl: "https://github.com/maludantass/barbie", 
  },
  {
    id: 5,
    title: "Gerenciador de Banco",
    description: "ERP completo para pequenas e médias empresas",
    image: "/business-management-system.png",
    tags: ["Angular", "Spring Boot", "MySQL"],
    category: "Enterprise",
    details:
      "Um jogo encantador que combina narrativa interativa, gráficos e áudio, permitindo ao jogador investigar pistas únicas geradas dinamicamente por uma IA. Desenvolvido em C utilizando Raylib, com lista encadeada para armazenamento de pistas e estrutura modular do código para cenas, interface e lógica do jogo.",
   
    githubUrl: "https://github.com/maludantass/Sistema-de-Gerenciamento-de-Bancos", 
  },
  {
    id: 6,
    title: "Site para EJ",
    description: "Site institucional da empresa júnior desenvolvido com Next.js, apresentando serviços, projetos e informações institucionais.",
    image: "/business-management-system.png",
    tags: ["Next.js", "React", "Vercel", "Tailwind CSS", "TypeScript"],
    category: "Enterprise",
    details:
      "Plataforma institucional moderna e responsiva, desenvolvida com Next.js e hospedada na Vercel. O site apresenta informações sobre a empresa júnior, seus serviços, projetos realizados e formas de contato, utilizando uma interface limpa e profissional.",
    liveUrl: "https://ej-website-3kfgohcc1-mariajuliadantas08-5922s-projects.vercel.app", 
    githubUrl: "https://github.com/mariajuliadantas/EjWebsite", 
  },
]

const certifications = [
  {
    id: 1,
    title: "AWS Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2024",
    image: "/aws-certification-badge.png",
    tags: ["Cloud", "AWS"],
    category: "Cloud Computing",
  },
  {
    id: 2,
    title: "Google Cloud Professional",
    issuer: "Google Cloud",
    date: "2023",
    image: "/google-cloud-certification.png",
    tags: ["Cloud", "GCP"],
    category: "Cloud Computing",
  },
  {
    id: 3,
    title: "React Advanced Patterns",
    issuer: "Meta",
    date: "2024",
    image: "/placeholder-ohp1f.png",
    tags: ["React", "Frontend"],
    category: "Frontend Development",
  },
  {
    id: 4,
    title: "Scrum Master Certified",
    issuer: "Scrum Alliance",
    date: "2023",
    image: "/scrum-master-certification.png",
    tags: ["Agile", "Management"],
    category: "Project Management",
  },
]

const skills = [
  { name: "Liderança", icon: Brain },
  { name: "Comunicação", icon: Globe },
  { name: "Trabalho em Equipe", icon: Code },
  { name: "Resolução de Problemas", icon: Database },
  { name: "Criatividade", icon: Palette },
  { name: "Adaptabilidade", icon: Smartphone },
]

export default function Portfolio() {
  const [selectedProjectFilter, setSelectedProjectFilter] = useState("Todos")
  const [selectedCertFilter, setCertSelectedFilter] = useState("Todos")
  const [isVisible, setIsVisible] = useState(false)
  const [skillsInView, setSkillsInView] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)
  const skillsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setIsVisible(true)

    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSkillsInView(true)
        }
      },
      { threshold: 0.3 },
    )

    if (skillsRef.current) {
      observer.observe(skillsRef.current)
    }

    return () => observer.disconnect()
  }, [isDarkMode])

  const projectCategories = ["Todos", ...Array.from(new Set(projects.map((p) => p.category)))]
  const certCategories = ["Todos", ...Array.from(new Set(certifications.map((c) => c.category)))]

  const filteredProjects =
    selectedProjectFilter === "Todos" ? projects : projects.filter((p) => p.category === selectedProjectFilter)

  const filteredCertifications =
    selectedCertFilter === "Todos" ? certifications : certifications.filter((c) => c.category === selectedCertFilter)

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" })
  }

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-6 right-6 z-50">
        <Button
          onClick={toggleTheme}
          size="icon"
          className="w-14 h-14 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 border-2 border-amber-400/30 shadow-lg hover:shadow-amber-500/25 transition-all duration-500 group"
        >
          <div className="relative w-6 h-6">
            <Sun
              className={`absolute inset-0 w-6 h-6 text-white transition-all duration-500 ${isDarkMode ? "rotate-90 scale-0" : "rotate-0 scale-100"}`}
            />
            <Moon
              className={`absolute inset-0 w-6 h-6 text-white transition-all duration-500 ${isDarkMode ? "rotate-0 scale-100" : "-rotate-90 scale-0"}`}
            />
          </div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 opacity-0 group-hover:opacity-20 transition-opacity duration-300 animate-pulse"></div>
        </Button>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-background to-orange-600/10" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-32 h-32 bg-primary/10 organic-shape animate-float" />
          <div
            className="absolute bottom-32 right-32 w-24 h-24 bg-accent/15 organic-shape animate-float"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary/20 organic-shape animate-float"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute top-1/3 right-1/4 w-20 h-20 bg-accent/10 organic-shape animate-float"
            style={{ animationDelay: "3s" }}
          />
          <div
            className="absolute top-10 right-10 w-12 h-12 bg-primary/15 organic-shape animate-float"
            style={{ animationDelay: "4s" }}
          />
          <div
            className="absolute bottom-10 left-10 w-28 h-28 bg-accent/8 organic-shape animate-float"
            style={{ animationDelay: "5s" }}
          />
          <div
            className="absolute top-2/3 right-1/3 w-14 h-14 bg-primary/12 organic-shape animate-float"
            style={{ animationDelay: "6s" }}
          />
        </div>

        <div
          className={`relative z-10 text-center px-4 max-w-4xl mx-auto ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
        >
          <div className="mb-8">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/fotoPerfil-46pP8BM1UPDYWKGXCK5zwnymw6UhLb.jpeg"
              alt="Foto do desenvolvedor"
              className="w-40 h-40 rounded-full mx-auto mb-6 border-2 border-amber-500/50 animate-pulse-glow glass-effect object-cover"
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6 bg-gradient-to-r from-amber-500 via-orange-600 to-amber-500 bg-clip-text text-transparent">
            Maria Júlia Dantas
            <br />
            <span className="text-foreground">Desenvolvedora Full Stack</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed">
            Transformo ideias em <span className="text-amber-500 font-semibold">experiências digitais</span> incríveis.
            <br />
            Especialista em criar soluções inovadoras que fazem a diferença.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 border-0 shadow-lg hover:shadow-amber-500/25 transition-all duration-300"
              onClick={() => scrollToSection("projects")}
            >
              Ver Projetos
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 glass-effect hover-glow border-amber-500/30 bg-transparent hover:bg-amber-500/10 hover:border-amber-400/50"
              onClick={() => scrollToSection("contact")}
            >
              Entre em Contato
            </Button>
          </div>

          <div className="flex justify-center gap-6">
            <Button
              variant="ghost"
              size="icon"
              className="w-12 h-12 hover-glow glass-effect hover:bg-amber-500/10"
              asChild
            >
              <a href="https://github.com/mariajuliadantas" target="_blank" rel="noopener noreferrer">
                <Github className="w-6 h-6" />
              </a>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-12 h-12 hover-glow glass-effect hover:bg-amber-500/10"
              asChild
            >
              <a href="https://linkedin.com/in/mariajuliadma" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-6 h-6" />
              </a>
            </Button>
            <Button variant="ghost" size="icon" className="w-12 h-12 hover-glow glass-effect hover:bg-amber-500/10">
              <Download className="w-6 h-6" />
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-amber-500" />
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 relative overflow-hidden" ref={skillsRef}>
        <div className="absolute inset-0">
          <div
            className="absolute top-10 left-1/4 w-20 h-20 bg-primary/5 organic-shape animate-float"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-20 right-1/4 w-16 h-16 bg-accent/8 organic-shape animate-float"
            style={{ animationDelay: "3s" }}
          />
          <div
            className="absolute top-1/2 right-10 w-12 h-12 bg-primary/10 organic-shape animate-float"
            style={{ animationDelay: "2s" }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold font-heading text-center mb-16 animate-slide-in-left">Soft Skills</h2>

          <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <div key={skill.name} className="group relative" style={{ animationDelay: `${index * 0.1}s` }}>
                {/* Skill bubble */}
                <div className="relative w-32 h-32 rounded-full glass-effect hover-glow transition-all duration-500 flex flex-col items-center justify-center cursor-pointer group-hover:scale-110 border border-amber-500/20">
                  <skill.icon className="w-8 h-8 text-primary mb-2 group-hover:text-accent transition-colors" />
                  <span className="text-sm font-medium text-center px-2">{skill.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 px-4 bg-gradient-to-b from-background to-muted/20 relative overflow-hidden"
      >
        <div className="absolute inset-0">
          <div
            className="absolute top-20 right-20 w-24 h-24 bg-accent/5 organic-shape animate-float"
            style={{ animationDelay: "2s" }}
          />
          <div
            className="absolute bottom-40 left-20 w-18 h-18 bg-primary/8 organic-shape animate-float"
            style={{ animationDelay: "4s" }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold font-heading text-center mb-8">Projetos</h2>
          <p className="text-xl text-center text-muted-foreground mb-12">
            Soluções inovadoras que criei para resolver problemas reais
          </p>

          {/* Filter Tags */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {projectCategories.map((category) => (
              <Button
                key={category}
                variant={selectedProjectFilter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedProjectFilter(category)}
                className={`transition-all duration-300 ${
                  selectedProjectFilter === category
                    ? "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 border-0"
                    : "glass-effect border-amber-500/30 hover-glow hover:bg-amber-500/10"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Projects Grid - Horizontal scroll on mobile */}
          <div className="md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 md:block hidden">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>

          {/* Mobile horizontal scroll */}
          <div className="md:hidden overflow-x-auto horizontal-scroll pb-4">
            <div className="flex gap-6" style={{ width: `${filteredProjects.length * 320}px` }}>
              {filteredProjects.map((project, index) => (
                <div key={project.id} className="flex-shrink-0 w-80">
                  <ProjectCard project={project} index={index} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute top-32 left-32 w-16 h-16 bg-primary/6 organic-shape animate-float"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-32 right-32 w-22 h-22 bg-accent/4 organic-shape animate-float"
            style={{ animationDelay: "3s" }}
          />
          <div
            className="absolute top-1/2 left-1/4 w-14 h-14 bg-primary/8 organic-shape animate-float"
            style={{ animationDelay: "5s" }}
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl font-bold font-heading text-center mb-8">Certificações</h2>
          <p className="text-xl text-center text-muted-foreground mb-12">
            Conhecimento validado por instituições reconhecidas
          </p>

          {/* Filter Tags */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {certCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCertFilter === category ? "default" : "outline"}
                size="sm"
                onClick={() => setCertSelectedFilter(category)}
                className={`transition-all duration-300 ${
                  selectedCertFilter === category
                    ? "bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 border-0"
                    : "glass-effect border-amber-500/30 hover-glow hover:bg-amber-500/10"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Certifications Grid - Horizontal scroll on mobile */}
          <div className="md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 md:block hidden">
            {filteredCertifications.map((cert, index) => (
              <CertificationCard key={cert.id} certification={cert} index={index} />
            ))}
          </div>

          {/* Mobile horizontal scroll */}
          <div className="md:hidden overflow-x-auto horizontal-scroll pb-4">
            <div className="flex gap-4" style={{ width: `${filteredCertifications.length * 280}px` }}>
              {filteredCertifications.map((cert, index) => (
                <div key={cert.id} className="flex-shrink-0 w-64">
                  <CertificationCard certification={cert} index={index} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-b from-muted/20 to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold font-heading mb-8">Vamos Trabalhar Juntos?</h2>
          <p className="text-xl text-muted-foreground mb-12">
            Estou sempre aberto a novos desafios e oportunidades incríveis
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 border-0 shadow-lg hover:shadow-amber-500/25"
              asChild
            >
              <a href="mailto:seu-email@exemplo.com">
                <Mail className="w-5 h-5 mr-2" />
                Enviar Email
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 glass-effect hover-glow border-amber-500/30 bg-transparent hover:bg-amber-500/10"
              asChild
            >
              <a href="https://linkedin.com/in/mariajuliadma" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 glass-effect border-orange-600/30 hover-glow bg-transparent hover:bg-orange-600/10"
            >
              <Download className="w-5 h-5 mr-2" />
              Baixar CV
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-primary/20">
        <div className="max-w-6xl mx-auto text-center text-muted-foreground">
          <p>&copy; Maria Júlia Dantas. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  )
}

// Project Card Component
function ProjectCard({ project, index }: { project: any; index: number }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card
          className="group cursor-pointer organic-card hover-glow transition-all duration-500 animate-fade-in-up overflow-hidden border-amber-500/20 hover:border-amber-400/40"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="relative h-64 bg-gradient-to-br from-muted/20 to-muted/5 flex items-center justify-center overflow-hidden">
            {/* Desktop mockup */}
            <div className="relative transform -rotate-12 scale-90 group-hover:scale-95 group-hover:rotate-6 transition-all duration-500">
              <div className="w-64 h-40 bg-muted/80 rounded-lg border-2 border-primary/20 shadow-lg">
                <div className="h-8 bg-muted/60 rounded-t-lg flex items-center px-3 gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="p-3 h-30">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover rounded"
                  />
                </div>
              </div>
              <div className="w-68 h-5 bg-muted/60 rounded-b-xl -mt-1"></div>
            </div>

            {/* Mobile mockup */}
            <div className="absolute right-6 top-6 transform rotate-12 scale-110 group-hover:scale-115 group-hover:-rotate-6 transition-all duration-500">
              <div className="w-20 h-36 bg-muted/80 rounded-xl border border-primary/20 shadow-lg">
                <div className="h-3 bg-muted/60 rounded-t-xl"></div>
                <div className="p-1.5 h-28">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-full object-cover rounded-sm"
                  />
                </div>
                <div className="h-3 bg-muted/60 rounded-b-xl"></div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute top-4 left-4 w-8 h-8 bg-primary/10 rounded-full animate-pulse"></div>
            <div
              className="absolute bottom-4 right-4 w-6 h-6 bg-accent/15 rounded-full animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
          </div>

          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-2 group-hover:text-amber-500 transition-colors">{project.title}</h3>
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag: string) => (
                <Badge key={tag} variant="secondary" className="text-xs glass-effect">
                  {tag}
                </Badge>
              ))}
            </div>
            <Badge className="mb-2 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700">
              {project.category}
            </Badge>
          </CardContent>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto organic-card">
        <DialogHeader>
          <DialogTitle className="text-2xl mb-4">{project.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-6">
          <img
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            className="w-full h-64 object-cover rounded-lg"
          />
          <p className="text-muted-foreground leading-relaxed">{project.details}</p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag: string) => (
              <Badge key={tag} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
          <div className="flex gap-4">
            <Button asChild>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="w-4 h-4 mr-2" />
                Ver Projeto
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2" />
                Código
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}

// Certification Card Component
function CertificationCard({ certification, index }: { certification: any; index: number }) {
  return (
    <div className="group relative animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
      {/* Certificate design */}
      <div className="relative w-full h-48 bg-gradient-to-br from-muted/10 via-background to-muted/5 rounded-lg border-2 border-amber-500/20 hover-glow transition-all duration-300 group-hover:scale-105 overflow-hidden">
        {/* Certificate border decoration */}
        <div className="absolute inset-2 border border-orange-600/30 rounded-lg"></div>
        <div className="absolute inset-4 border border-amber-500/20 rounded-lg"></div>

        {/* Certificate ribbon */}
        <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
          <div className="absolute top-4 right-4 w-20 h-6 bg-gradient-to-r from-amber-500 to-orange-600 transform rotate-45 origin-center"></div>
        </div>

        {/* Certificate content */}
        <div className="relative z-10 p-6 h-full flex flex-col items-center justify-center text-center">
          <Award className="w-8 h-8 text-amber-500 mb-2" />
          <h3 className="text-sm font-bold mb-1 line-clamp-2">{certification.title}</h3>
          <p className="text-xs text-muted-foreground mb-1">{certification.issuer}</p>
          <p className="text-xs text-orange-600 font-semibold mb-3">{certification.date}</p>

          <div className="flex flex-wrap gap-1 justify-center mb-2">
            {certification.tags.slice(0, 2).map((tag: string) => (
              <Badge key={tag} variant="secondary" className="text-xs glass-effect px-2 py-0">
                {tag}
              </Badge>
            ))}
          </div>

          <Badge className="text-xs bg-gradient-to-r from-amber-500 to-orange-600 px-3">{certification.category}</Badge>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-2 left-2 w-3 h-3 bg-amber-500/20 rounded-full"></div>
        <div className="absolute bottom-2 right-2 w-3 h-3 bg-orange-600/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1 w-2 h-2 bg-amber-500/15 rounded-full"></div>
        <div className="absolute top-1/2 right-1 w-2 h-2 bg-orange-600/15 rounded-full"></div>
      </div>
    </div>
  )
}
