import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useState } from "react";
import { Mail, Phone, Radio, Zap, Wifi, Cpu } from "lucide-react";
import Gallery from "@/components/Gallery";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error("Por favor, preencha todos os campos.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xovzbzvl", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        }),
      });

      if (response.ok) {
        toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        toast.error("Erro ao enviar a mensagem. Tente novamente.");
      }
    } catch (error) {
      console.error("Erro:", error);
      toast.error("Erro ao enviar a mensagem. Tente novamente.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Cpu className="w-8 h-8 text-blue-600" />
            <h1 className="text-2xl font-bold text-gray-900">DWS TELECOM</h1>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#xapp" className="text-gray-700 hover:text-blue-600 transition">
              xApp
            </a>
            <a href="#5g" className="text-gray-700 hover:text-blue-600 transition">
              5G
            </a>
            <a href="#rapp" className="text-gray-700 hover:text-blue-600 transition">
              rApp
            </a>
            <a href="#6g10g" className="text-gray-700 hover:text-blue-600 transition">
              6G/10G
            </a>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition">
              Contato
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Soluções Inovadoras para Telecomunicações
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-blue-100">
            Tecnologia de ponta para redes 5G, 6G/10G e Open RAN
          </p>
          <Button
            size="lg"
            className="bg-white text-blue-600 hover:bg-blue-50"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Entrar em Contato
          </Button>
        </div>
      </section>

      {/* Introdução */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4 text-gray-900">Sobre a DWS TELECOM</h3>
            <p className="text-lg text-gray-700 mb-6">
              A DWS TELECOM é uma empresa especializada em fornecer soluções de software e módulos otimizados para o ecossistema de telecomunicações. Nossa missão é capacitar operadoras e integradores com ferramentas de alto desempenho para gerenciar, otimizar e inovar em suas redes.
            </p>
            <p className="text-lg text-gray-700">
              Oferecemos um portfólio de módulos e pacotes de software projetados para diferentes camadas da arquitetura de rede, garantindo eficiência, flexibilidade e inovação contínua.
            </p>
          </div>
        </div>
      </section>

      {/* Soluções */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">Nossas Soluções</h3>

          {/* xApp */}
          <div id="xapp" className="mb-12">
            <Card className="border-0 shadow-lg hover:shadow-xl transition">
              <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-t-lg">
                <div className="flex items-center gap-3">
                  <Radio className="w-8 h-8" />
                  <div>
                    <CardTitle className="text-2xl">xApp</CardTitle>
                    <CardDescription className="text-blue-100">
                      Inteligência em Tempo Quase Real
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-4">
                  Fornecemos pacotes completos de software prontos para implantação como <strong>xApp</strong> no <strong>Near-RT RIC (Radio Intelligent Controller em Tempo Quase Real)</strong> da arquitetura Open RAN.
                </p>
                <p className="text-gray-700 mb-4">
                  Nossas soluções xApp são projetadas para:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Otimização dinâmica de recursos de rede</li>
                  <li>Implementação de políticas de controle em tempo quase real</li>
                  <li>Melhoria da experiência do usuário (QoE) e eficiência espectral</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* 5G */}
          <div id="5g" className="mb-12">
            <Card className="border-0 shadow-lg hover:shadow-xl transition">
              <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-t-lg">
                <div className="flex items-center gap-3">
                  <Wifi className="w-8 h-8" />
                  <div>
                    <CardTitle className="text-2xl">5G</CardTitle>
                    <CardDescription className="text-green-100">
                      Otimização para Redes Atuais
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-4">
                  Desenvolvemos módulos <strong>DWN (Dynamic Waveform Navigator)</strong> especificamente otimizados para o desempenho máximo em redes <strong>5G</strong> na faixa de frequência sub-6 GHz.
                </p>
                <p className="text-gray-700 mb-4">
                  Estes módulos podem ser utilizados:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Em simuladores como o srsRAN para testes e validação</li>
                  <li>Como base para o desenvolvimento de xApps 5G personalizados</li>
                  <li>Para garantir a estabilidade e a capacidade da rede 5G</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* rApp */}
          <div id="rapp" className="mb-12">
            <Card className="border-0 shadow-lg hover:shadow-xl transition">
              <CardHeader className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-t-lg">
                <div className="flex items-center gap-3">
                  <Zap className="w-8 h-8" />
                  <div>
                    <CardTitle className="text-2xl">rApp</CardTitle>
                    <CardDescription className="text-purple-100">
                      Gestão e Políticas de Longo Prazo
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-4">
                  Nossos pacotes <strong>rApp</strong> são soluções completas para implantação no <strong>Non-RT RIC (Radio Intelligent Controller em Tempo Não Real)</strong>.
                </p>
                <p className="text-gray-700 mb-4">
                  Eles são ideais para:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Definição e aplicação de políticas de rede de longo prazo</li>
                  <li>Análise de dados e otimização de rede baseada em machine learning</li>
                  <li>Garantia de conformidade e gestão de recursos em escala</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* 6G/10G */}
          <div id="6g10g" className="mb-12">
            <Card className="border-0 shadow-lg hover:shadow-xl transition">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-t-lg">
                <div className="flex items-center gap-3">
                  <Cpu className="w-8 h-8" />
                  <div>
                    <CardTitle className="text-2xl">6G/10G</CardTitle>
                    <CardDescription className="text-orange-100">
                      Preparando o Futuro
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-gray-700 mb-4">
                  Estamos na vanguarda da inovação com módulos <strong>DWN</strong> otimizados para as futuras gerações <strong>6G e 10G</strong> (frequências THz/mmWave).
                </p>
                <p className="text-gray-700 mb-4">
                  Nossos coeficientes ajustados garantem:
                </p>
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  <li>Estabilidade em ambientes de alta densidade</li>
                  <li>Alta taxa de transferência de dados (10 Gbps e além)</li>
                  <li>Preparação da infraestrutura para as demandas de comunicação do futuro</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Galeria de Imagens */}
      <Gallery />

      {/* Formulário de Contato */}
      <section id="contact" className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-2xl">
          <h3 className="text-3xl font-bold text-center mb-4 text-gray-900">Entre em Contato</h3>
          <p className="text-center text-gray-700 mb-8">
            Preencha o formulário abaixo e entraremos em contato com você em breve.
          </p>

          <Card className="border-0 shadow-lg">
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome *
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Seu nome"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="seu@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Assunto *
                  </label>
                  <Input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Assunto da mensagem"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mensagem *
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Sua mensagem aqui..."
                    rows={5}
                    required
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-0 shadow-md">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <Mail className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">E-mail</p>
                    <p className="text-gray-700">rvolpatogamboavolpato@gmail.com</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <Phone className="w-8 h-8 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900">Telefone</p>
                    <p className="text-gray-700">+55 19 99471-6723</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="mb-2">© 2025 DWS TELECOM. Todos os direitos reservados.</p>
          <p className="text-gray-400">
            Soluções inovadoras para o futuro das telecomunicações.
          </p>
        </div>
      </footer>
    </div>
  );
}
