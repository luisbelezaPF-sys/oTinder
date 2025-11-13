"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Heart,
  LogOut,
  User,
  Settings,
  BookOpen,
  MessageCircle,
  TrendingUp,
  Calendar,
  Award,
  CheckCircle,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { auth, User as SupabaseUser } from "@/lib/supabase";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { user: currentUser } = await auth.getCurrentUser();
    
    if (!currentUser) {
      router.push("/login");
      return;
    }

    setUser(currentUser);
    setLoading(false);
  };

  const handleLogout = async () => {
    await auth.signOut();
    router.push("/");
  };

  const handleContactWhatsApp = () => {
    const whatsappNumber = "5537998367198";
    const message = `Olá! Sou assinante (${user?.email}) e gostaria de suporte.`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50 flex items-center justify-center">
        <div className="text-center">
          <Heart className="w-16 h-16 text-pink-600 fill-pink-600 animate-pulse mx-auto mb-4" />
          <p className="text-gray-600">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-red-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-pink-600 fill-pink-600" />
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
                  Área do Assinante
                </h1>
                <p className="text-sm text-gray-600">
                  Bem-vindo, {user?.user_metadata?.full_name || user?.email}
                </p>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-pink-600 text-pink-600 hover:bg-pink-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Banner de Boas-Vindas */}
        <div className="bg-gradient-to-r from-pink-600 to-red-600 rounded-2xl p-8 mb-8 text-white shadow-2xl">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                🎉 Bem-vindo à Mentoria Tinder!
              </h2>
              <p className="text-pink-100 mb-4 max-w-2xl">
                Você agora tem acesso exclusivo a todo conteúdo, materiais e suporte personalizado.
                Estamos aqui para transformar seus resultados no Tinder!
              </p>
              <Button
                onClick={handleContactWhatsApp}
                className="bg-white text-pink-600 hover:bg-pink-50"
              >
                <Phone className="w-4 h-4 mr-2" />
                Falar com o Mentor
              </Button>
            </div>
            <Award className="w-24 h-24 text-pink-200 hidden md:block" />
          </div>
        </div>

        {/* Cards de Estatísticas */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Status da Assinatura
              </CardTitle>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">Ativo</div>
              <p className="text-xs text-gray-600 mt-1">
                Acesso total aos conteúdos
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Materiais Disponíveis
              </CardTitle>
              <BookOpen className="w-5 h-5 text-pink-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">12</div>
              <p className="text-xs text-gray-600 mt-1">
                E-books, guias e templates
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Suporte
              </CardTitle>
              <MessageCircle className="w-5 h-5 text-pink-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">24/7</div>
              <p className="text-xs text-gray-600 mt-1">
                Via WhatsApp
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Conteúdo Exclusivo */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Materiais */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-pink-600" />
                Materiais Exclusivos
              </CardTitle>
              <CardDescription>
                Conteúdos disponíveis para assinantes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors cursor-pointer">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-gray-900">
                    Guia Completo: Perfil Irresistível
                  </div>
                  <div className="text-sm text-gray-600">
                    PDF com 50 páginas de estratégias
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors cursor-pointer">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-gray-900">
                    100 Openers Testados e Aprovados
                  </div>
                  <div className="text-sm text-gray-600">
                    Templates prontos para usar
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors cursor-pointer">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-gray-900">
                    Estratégias de Conversação
                  </div>
                  <div className="text-sm text-gray-600">
                    Vídeos e exemplos práticos
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-pink-50 rounded-lg hover:bg-pink-100 transition-colors cursor-pointer">
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <div className="font-medium text-gray-900">
                    Checklist de Otimização
                  </div>
                  <div className="text-sm text-gray-600">
                    Passo a passo para perfil perfeito
                  </div>
                </div>
              </div>

              <Button
                onClick={handleContactWhatsApp}
                className="w-full bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-700 hover:to-red-700 mt-4"
              >
                Solicitar Materiais via WhatsApp
              </Button>
            </CardContent>
          </Card>

          {/* Próximos Passos */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-pink-600" />
                Próximos Passos
              </CardTitle>
              <CardDescription>
                Comece sua jornada de transformação
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    1
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      Entre em contato via WhatsApp
                    </div>
                    <div className="text-sm text-gray-600">
                      Agende sua primeira sessão de análise de perfil
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    2
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      Baixe os materiais exclusivos
                    </div>
                    <div className="text-sm text-gray-600">
                      Acesse guias, templates e checklists
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    3
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      Otimize seu perfil
                    </div>
                    <div className="text-sm text-gray-600">
                      Aplique as estratégias com suporte do mentor
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-pink-600 text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    4
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">
                      Comece a praticar
                    </div>
                    <div className="text-sm text-gray-600">
                      Use os openers e técnicas de conversação
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-4 mt-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="font-medium text-gray-900 mb-1">
                      Suporte Total Garantido
                    </div>
                    <p className="text-sm text-gray-700">
                      Você tem acesso direto ao mentor via WhatsApp para tirar dúvidas,
                      revisar conversas e receber feedback personalizado.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <Card className="mt-8 bg-gradient-to-r from-pink-600 to-red-600 text-white border-0">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">
                  Pronto para começar?
                </h3>
                <p className="text-pink-100">
                  Entre em contato agora e agende sua primeira sessão de mentoria personalizada.
                </p>
              </div>
              <Button
                onClick={handleContactWhatsApp}
                size="lg"
                className="bg-white text-pink-600 hover:bg-pink-50 whitespace-nowrap"
              >
                <Phone className="w-5 h-5 mr-2" />
                Falar com o Mentor
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
