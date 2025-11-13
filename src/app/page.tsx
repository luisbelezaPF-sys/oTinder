"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Heart, 
  MessageCircle, 
  Users, 
  BookOpen, 
  Star, 
  Calendar,
  Mail,
  Phone,
  Instagram,
  Linkedin,
  Twitter,
  CheckCircle,
  TrendingUp,
  Award,
  Target,
  Sparkles,
  ArrowRight,
  Menu,
  X,
  LogIn
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export default function Home() {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Redireciona para WhatsApp ao enviar formulário
    const whatsappNumber = "5537998367198";
    const message = `Olá! Meu nome é ${formData.name}. ${formData.message}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleServiceClick = (serviceName: string) => {
    // Redireciona para WhatsApp ao clicar em qualquer pacote/serviço
    const whatsappNumber = "5537998367198";
    const message = `Olá! Tenho interesse no pacote: ${serviceName}. Gostaria de saber mais detalhes e como funciona o suporte completo para criar um perfil matador e desenvolver diálogos no Tinder.`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <Heart className="w-8 h-8 text-pink-600 fill-pink-600" />
              <span className="text-xl font-bold bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
                Mentoria Tinder
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              <button onClick={() => scrollToSection("home")} className="text-gray-700 hover:text-pink-600 transition-colors">
                Início
              </button>
              <button onClick={() => scrollToSection("about")} className="text-gray-700 hover:text-pink-600 transition-colors">
                Sobre Mim
              </button>
              <button onClick={() => scrollToSection("services")} className="text-gray-700 hover:text-pink-600 transition-colors">
                Serviços
              </button>
              <button onClick={() => scrollToSection("blog")} className="text-gray-700 hover:text-pink-600 transition-colors">
                Blog
              </button>
              <button onClick={() => scrollToSection("testimonials")} className="text-gray-700 hover:text-pink-600 transition-colors">
                Depoimentos
              </button>
              <Button onClick={() => scrollToSection("contact")} className="bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700">
                Contato
              </Button>
              <Button 
                onClick={() => router.push("/login")}
                variant="outline"
                className="border-pink-600 text-pink-600 hover:bg-pink-50"
              >
                <LogIn className="w-4 h-4 mr-2" />
                Área do Assinante
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 space-y-3">
              <button onClick={() => scrollToSection("home")} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg">
                Início
              </button>
              <button onClick={() => scrollToSection("about")} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg">
                Sobre Mim
              </button>
              <button onClick={() => scrollToSection("services")} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg">
                Serviços
              </button>
              <button onClick={() => scrollToSection("blog")} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg">
                Blog
              </button>
              <button onClick={() => scrollToSection("testimonials")} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-pink-50 rounded-lg">
                Depoimentos
              </button>
              <button onClick={() => scrollToSection("contact")} className="block w-full text-left px-4 py-2 bg-gradient-to-r from-pink-600 to-red-600 text-white rounded-lg">
                Contato
              </button>
              <button 
                onClick={() => router.push("/login")}
                className="block w-full text-left px-4 py-2 border-2 border-pink-600 text-pink-600 rounded-lg"
              >
                <LogIn className="w-4 h-4 inline mr-2" />
                Área do Assinante
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 px-4 py-2 rounded-full text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                Transforme Seus Matches em Conexões Reais
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Domine o Tinder e Conquiste{" "}
                <span className="bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
                  Resultados Reais
                </span>
              </h1>
              <p className="text-lg text-gray-600">
                Aprenda estratégias comprovadas para criar perfis irresistíveis, iniciar conversas envolventes e transformar matches em encontros memoráveis.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => scrollToSection("contact")}
                  size="lg" 
                  className="bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 text-lg px-8"
                >
                  Agendar Sessão Gratuita
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  onClick={() => scrollToSection("services")}
                  size="lg" 
                  variant="outline"
                  className="text-lg px-8 border-2 border-pink-600 text-pink-600 hover:bg-pink-50"
                >
                  Ver Serviços
                </Button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Clientes Atendidos</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">95%</div>
                  <div className="text-sm text-gray-600">Taxa de Sucesso</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-gray-900">4.9★</div>
                  <div className="text-sm text-gray-600">Avaliação Média</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-red-400 rounded-3xl blur-3xl opacity-20"></div>
              <div className="relative bg-white rounded-3xl shadow-2xl p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-white fill-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">Resultados Garantidos</div>
                    <div className="text-gray-600">Ou seu dinheiro de volta</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">Perfil otimizado para mais matches</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">Técnicas de conversa comprovadas</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">Estratégias para encontros reais</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle className="w-6 h-6 text-green-500" />
                    <span className="text-gray-700">Suporte contínuo e personalizado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Sobre Mim
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Especialista em relacionamentos digitais e estratégias de conexão
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 to-red-400 rounded-3xl blur-2xl opacity-20"></div>
              <div className="relative bg-gradient-to-br from-pink-100 to-red-100 rounded-3xl p-8 h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-pink-500 to-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <Award className="w-16 h-16 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-gray-900">Mentor Certificado</div>
                  <div className="text-gray-700">Especialista em Relacionamentos</div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <p className="text-gray-700 leading-relaxed">
                Com mais de 5 anos de experiência em coaching de relacionamentos e vendas, ajudei centenas de pessoas a transformarem suas vidas amorosas através de estratégias comprovadas no Tinder.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Minha abordagem combina psicologia comportamental, técnicas de comunicação persuasiva e análise de dados para criar perfis que se destacam e conversas que convertem matches em encontros reais.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Já treinei desde iniciantes que nunca tiveram um match até profissionais que queriam otimizar seus resultados. Meu método é personalizado, prático e focado em resultados mensuráveis.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-pink-50 rounded-xl p-4">
                  <TrendingUp className="w-8 h-8 text-pink-600 mb-2" />
                  <div className="text-2xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Clientes Transformados</div>
                </div>
                <div className="bg-red-50 rounded-xl p-4">
                  <Target className="w-8 h-8 text-red-600 mb-2" />
                  <div className="text-2xl font-bold text-gray-900">95%</div>
                  <div className="text-sm text-gray-600">Taxa de Sucesso</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Serviços de Mentoria
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Escolha o formato que melhor se adapta às suas necessidades
            </p>
          </div>

          {/* Banner de Suporte Pós-Pagamento */}
          <div className="mb-12 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl p-6 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  🎯 Suporte Completo Após o Pagamento
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Após confirmar seu pagamento, entre em contato pelo WhatsApp</strong> e você receberá:
                </p>
                <ul className="mt-3 space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Total suporte para criar um perfil matador</strong> - fotos, bio, descrição otimizada</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Auxílio inicial para desenvolver diálogos no próprio Tinder</strong> - aprenda na prática</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span><strong>Acompanhamento personalizado</strong> até você dominar as técnicas</span>
                  </li>
                </ul>
                <div className="mt-4 bg-white rounded-lg p-4 border border-green-200">
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Como funciona:</strong>
                  </p>
                  <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
                    <li>Escolha seu pacote abaixo e clique no botão</li>
                    <li>Você será redirecionado para o WhatsApp</li>
                    <li>Informe o pacote escolhido e realize o pagamento</li>
                    <li>Comece imediatamente a criar seu perfil matador com suporte total</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Sessões Individuais */}
            <Card className="border-2 hover:border-pink-300 transition-all hover:shadow-xl">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl">Sessões Individuais</CardTitle>
                <CardDescription>Mentoria personalizada 1-on-1</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold text-gray-900">
                  R$ 297
                  <span className="text-lg font-normal text-gray-600">/sessão</span>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Análise completa do seu perfil</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Estratégias personalizadas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Revisão de conversas</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Suporte por 7 dias</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Material exclusivo</span>
                  </li>
                </ul>
                <Button 
                  onClick={() => handleServiceClick("Sessões Individuais - R$ 297")}
                  className="w-full bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700"
                >
                  Contratar via WhatsApp
                </Button>
              </CardContent>
            </Card>

            {/* Workshops em Grupo */}
            <Card className="border-2 border-pink-500 hover:border-pink-600 transition-all shadow-xl relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-600 to-red-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                Mais Popular
              </div>
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl">Workshops em Grupo</CardTitle>
                <CardDescription>Aprenda com outros participantes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold text-gray-900">
                  R$ 497
                  <span className="text-lg font-normal text-gray-600">/workshop</span>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">4 horas de conteúdo intensivo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Networking com outros participantes</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Exercícios práticos ao vivo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Grupo exclusivo no WhatsApp</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Certificado de participação</span>
                  </li>
                </ul>
                <Button 
                  onClick={() => handleServiceClick("Workshops em Grupo - R$ 497")}
                  className="w-full bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700"
                >
                  Contratar via WhatsApp
                </Button>
              </CardContent>
            </Card>

            {/* E-books e Guias */}
            <Card className="border-2 hover:border-pink-300 transition-all hover:shadow-xl">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-xl flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-2xl">E-books e Guias</CardTitle>
                <CardDescription>Aprenda no seu ritmo</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold text-gray-900">
                  R$ 97
                  <span className="text-lg font-normal text-gray-600">/guia</span>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Guia completo em PDF</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Templates de mensagens</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Checklist de otimização</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Acesso vitalício</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">Atualizações gratuitas</span>
                  </li>
                </ul>
                <Button 
                  onClick={() => handleServiceClick("E-books e Guias - R$ 97")}
                  className="w-full bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700"
                >
                  Contratar via WhatsApp
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Blog e Dicas
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Conteúdo gratuito para você começar a melhorar seus resultados hoje
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-full h-48 bg-gradient-to-br from-pink-200 to-red-200 rounded-lg mb-4 flex items-center justify-center">
                  <Heart className="w-16 h-16 text-pink-600" />
                </div>
                <CardTitle>Como Criar um Perfil Irresistível</CardTitle>
                <CardDescription>5 min de leitura</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Descubra os elementos essenciais que fazem um perfil se destacar e gerar mais matches. Aprenda a escolher fotos, escrever bio e muito mais.
                </p>
                <Button variant="outline" className="w-full border-pink-600 text-pink-600 hover:bg-pink-50">
                  Ler Artigo
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-full h-48 bg-gradient-to-br from-pink-200 to-red-200 rounded-lg mb-4 flex items-center justify-center">
                  <MessageCircle className="w-16 h-16 text-pink-600" />
                </div>
                <CardTitle>10 Openers Que Sempre Funcionam</CardTitle>
                <CardDescription>7 min de leitura</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Pare de usar "oi, tudo bem?" e aprenda openers criativos que geram respostas e iniciam conversas envolventes que levam a encontros.
                </p>
                <Button variant="outline" className="w-full border-pink-600 text-pink-600 hover:bg-pink-50">
                  Ler Artigo
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-full h-48 bg-gradient-to-br from-pink-200 to-red-200 rounded-lg mb-4 flex items-center justify-center">
                  <Target className="w-16 h-16 text-pink-600" />
                </div>
                <CardTitle>Estratégias Para Marcar o Primeiro Encontro</CardTitle>
                <CardDescription>6 min de leitura</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-4">
                  Aprenda o momento certo e a forma ideal de propor um encontro, aumentando suas chances de sucesso e evitando rejeições.
                </p>
                <Button variant="outline" className="w-full border-pink-600 text-pink-600 hover:bg-pink-50">
                  Ler Artigo
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              O Que Meus Clientes Dizem
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Resultados reais de pessoas que transformaram suas vidas
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-pink-50 to-white">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold">
                    RC
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Cliente Satisfeito</div>
                    <div className="text-sm text-gray-600">São Paulo, SP</div>
                  </div>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 italic">
                  "Em apenas 2 semanas, meus matches triplicaram! As estratégias são práticas e funcionam de verdade. Já marquei 5 encontros e estou saindo com alguém incrível."
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-50 to-white">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold">
                    MS
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Cliente Satisfeita</div>
                    <div className="text-sm text-gray-600">Rio de Janeiro, RJ</div>
                  </div>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 italic">
                  "Estava frustrada com o Tinder até fazer a mentoria. Aprendi a filtrar matches de qualidade e agora tenho conversas muito mais interessantes. Recomendo!"
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-50 to-white">
              <CardHeader>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-red-500 rounded-full flex items-center justify-center text-white font-bold">
                    TA
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">Cliente Satisfeito</div>
                    <div className="text-sm text-gray-600">Belo Horizonte, MG</div>
                  </div>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 italic">
                  "O workshop em grupo foi incrível! Além de aprender muito, fiz amigos que estão na mesma jornada. Minha confiança aumentou 1000% e os resultados apareceram."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Entre em Contato
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Agende sua sessão gratuita ou tire suas dúvidas
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Informações de Contato</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-pink-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">WhatsApp</div>
                      <div className="text-gray-600">Disponível para contato</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-pink-600" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">Horário de Atendimento</div>
                      <div className="text-gray-600">Seg - Sex: 9h às 18h</div>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">Redes Sociais</h3>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center hover:bg-pink-200 transition-colors">
                    <Instagram className="w-6 h-6 text-pink-600" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center hover:bg-pink-200 transition-colors">
                    <Linkedin className="w-6 h-6 text-pink-600" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center hover:bg-pink-200 transition-colors">
                    <Twitter className="w-6 h-6 text-pink-600" />
                  </a>
                </div>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-red-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Fale Comigo no WhatsApp</h3>
                <p className="text-gray-700 mb-4">
                  Clique no botão abaixo para iniciar uma conversa direta
                </p>
                <Button 
                  onClick={() => window.open('https://wa.me/5537998367198', '_blank')}
                  className="w-full bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Abrir WhatsApp
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Envie uma Mensagem</CardTitle>
                <CardDescription>Respondo em até 24 horas</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Nome Completo</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Seu nome"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="seu@email.com"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Telefone (WhatsApp)</Label>
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(11) 99999-9999"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Mensagem</Label>
                    <Textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Conte-me sobre seus objetivos e como posso ajudar..."
                      rows={5}
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700"
                  >
                    Enviar via WhatsApp
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
                <span className="text-xl font-bold">Mentoria Tinder</span>
              </div>
              <p className="text-gray-400">
                Transformando matches em conexões reais desde 2019
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button onClick={() => scrollToSection("home")} className="hover:text-pink-500 transition-colors">Início</button></li>
                <li><button onClick={() => scrollToSection("about")} className="hover:text-pink-500 transition-colors">Sobre Mim</button></li>
                <li><button onClick={() => scrollToSection("services")} className="hover:text-pink-500 transition-colors">Serviços</button></li>
                <li><button onClick={() => scrollToSection("blog")} className="hover:text-pink-500 transition-colors">Blog</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Serviços</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-pink-500 transition-colors">Sessões Individuais</a></li>
                <li><a href="#" className="hover:text-pink-500 transition-colors">Workshops</a></li>
                <li><a href="#" className="hover:text-pink-500 transition-colors">E-books</a></li>
                <li><a href="#" className="hover:text-pink-500 transition-colors">Consultoria</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <p className="text-gray-400 mb-4">Receba dicas exclusivas semanalmente</p>
              <div className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Seu email" 
                  className="bg-gray-800 border-gray-700 text-white"
                />
                <Button className="bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700">
                  OK
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2024 Mentoria Tinder. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm text-gray-400">
              <a href="#" className="hover:text-pink-500 transition-colors">Política de Privacidade</a>
              <a href="#" className="hover:text-pink-500 transition-colors">Termos de Uso</a>
              <a href="#" className="hover:text-pink-500 transition-colors">FAQ</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
