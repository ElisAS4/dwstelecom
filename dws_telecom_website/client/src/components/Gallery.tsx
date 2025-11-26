import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  color: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "xapp",
    title: "xApp - Near-RT RIC",
    description:
      "Inteligência em Tempo Quase Real para otimização dinâmica de recursos de rede e implementação de políticas de controle em tempo quase real.",
    image: "/xapp-demo.jpg",
    color: "from-blue-500 to-blue-600",
  },
  {
    id: "5g",
    title: "5G - Sub-6 GHz",
    description:
      "Módulos DWN otimizados para redes 5G com máximo desempenho na faixa de frequência sub-6 GHz, garantindo estabilidade e capacidade.",
    image: "/5g-demo.jpg",
    color: "from-green-500 to-green-600",
  },
  {
    id: "rapp",
    title: "rApp - Non-RT RIC",
    description:
      "Gestão de políticas de longo prazo com análise de dados e otimização de rede baseada em machine learning para conformidade em escala.",
    image: "/rapp-demo.jpg",
    color: "from-purple-500 to-purple-600",
  },
  {
    id: "6g10g",
    title: "6G/10G - Futuro",
    description:
      "Tecnologia inovadora para frequências THz/mmWave com estabilidade em ambientes de alta densidade e taxa de transferência de 10 Gbps e além.",
    image: "/6g10g-demo.jpg",
    color: "from-orange-500 to-orange-600",
  },
];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const currentItem = galleryItems[selectedIndex];

  const goToPrevious = () => {
    setSelectedIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setSelectedIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="container mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12 text-gray-900">
          Galeria de Tecnologias
        </h3>

        {/* Main Gallery Display */}
        <div className="max-w-4xl mx-auto">
          <div className="relative mb-8">
            {/* Main Image */}
            <div
              className={`relative overflow-hidden rounded-lg shadow-lg bg-gradient-to-br ${currentItem.color} aspect-video cursor-pointer`}
              onClick={() => setIsLightboxOpen(true)}
            >
              <img
                src={currentItem.image}
                alt={currentItem.title}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/20 hover:bg-black/10 transition-colors" />
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-900 rounded-full p-2 transition-all shadow-md"
              aria-label="Imagem anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-900 rounded-full p-2 transition-all shadow-md"
              aria-label="Próxima imagem"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image Counter */}
            <div className="absolute bottom-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
              {selectedIndex + 1} / {galleryItems.length}
            </div>
          </div>

          {/* Title and Description */}
          <div className="mb-8">
            <h4 className="text-2xl font-bold text-gray-900 mb-2">
              {currentItem.title}
            </h4>
            <p className="text-gray-700 text-lg leading-relaxed">
              {currentItem.description}
            </p>
          </div>

          {/* Thumbnail Navigation */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {galleryItems.map((item, index) => (
              <button
                key={item.id}
                onClick={() => setSelectedIndex(index)}
                className={`relative overflow-hidden rounded-lg transition-all ${
                  selectedIndex === index
                    ? "ring-4 ring-blue-500 scale-105"
                    : "hover:scale-105"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-24 object-cover"
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 hover:opacity-20 transition-opacity`}
                />
              </button>
            ))}
          </div>

          {/* View Fullscreen Button */}
          <div className="text-center">
            <Button
              onClick={() => setIsLightboxOpen(true)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Ver em Tela Cheia
            </Button>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative max-w-6xl w-full">
            {/* Close Button */}
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
              aria-label="Fechar"
            >
              <X className="w-8 h-8" />
            </button>

            {/* Lightbox Image */}
            <img
              src={currentItem.image}
              alt={currentItem.title}
              className="w-full h-auto rounded-lg"
            />

            {/* Lightbox Navigation */}
            <button
              onClick={goToPrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 transition-all"
              aria-label="Imagem anterior"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            <button
              onClick={goToNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white rounded-full p-3 transition-all"
              aria-label="Próxima imagem"
            >
              <ChevronRight className="w-8 h-8" />
            </button>

            {/* Lightbox Info */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
              <h4 className="text-white text-2xl font-bold mb-2">
                {currentItem.title}
              </h4>
              <p className="text-gray-200">{currentItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
