import {
  MessageSquare,
  Code2,
  CheckCircle,
  Bot,
  Play,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: MessageSquare,
    title: "Quizzes interactivos",
    description:
      "Evalua tu comprension en tiempo real con preguntas que refuerzan cada concepto clave.",
    color: "primary",
  },
  {
    icon: Code2,
    title: "Proyectos practicos",
    description:
      "Construi proyectos reales que podes agregar a tu portfolio y demostrar tus habilidades.",
    color: "secondary",
  },
  {
    icon: CheckCircle,
    title: "Feedback inmediato",
    description:
      "Recibe correciones y sugerencias al instante para mejorar continuamente.",
    color: "accent",
  },
  {
    icon: Bot,
    title: "Tutor IA",
    description:
      "Un asistente inteligente disponible 24/7 para resolver tus dudas y guiarte.",
    color: "primary",
  },
];

export function InteractivityShowcase() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full mb-4">
              Aprendizaje efectivo
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Aprendizaje que{" "}
              <span className="text-gradient-primary">realmente funciona</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Nuestra metodologia combina teoria y practica de forma interactiva
              para que retengas mas y aprendas haciendo.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/20 hover:shadow-md transition-all"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      feature.color === "primary"
                        ? "bg-primary/10 text-primary"
                        : feature.color === "secondary"
                        ? "bg-secondary/10 text-secondary"
                        : "bg-accent/10 text-accent"
                    }`}
                  >
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Lesson Mockup */}
          <div className="relative">
            <div className="bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
              {/* Video player header */}
              <div className="bg-foreground/5 p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Leccion 3: Funciones en JavaScript
                  </span>
                </div>
              </div>

              {/* Video area */}
              <div className="relative bg-foreground/5 aspect-video flex items-center justify-center">
                <img
                  src="https://images.composerapi.com/019bde66-7266-717a-bb35-c08a7b6fc414/assets/images/unnamed__2__1768962830589_019bde66-b0fd-709b-9adc-02e467faa8d1.jpg"
                  alt="Leccion interactiva"
                  className="w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-105 transition-transform">
                    <Play className="w-8 h-8 ml-1" fill="white" />
                  </button>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full w-[65%] bg-primary rounded-full" />
                  </div>
                </div>
              </div>

              {/* Interactive quiz section */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                    Quiz rapido
                  </div>
                  <span className="text-xs text-muted-foreground">
                    Pregunta 2 de 5
                  </span>
                </div>

                <p className="font-medium text-foreground mb-4">
                  Cual es la forma correcta de declarar una funcion flecha en
                  JavaScript?
                </p>

                <div className="space-y-3">
                  <button className="w-full p-3 text-left rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full border-2 border-muted-foreground/30 flex-shrink-0" />
                    <code className="text-sm">function = () =&gt; {"{}"}</code>
                  </button>
                  <button className="w-full p-3 text-left rounded-lg border-2 border-accent bg-accent/10 flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-accent text-white flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <code className="text-sm">const fn = () =&gt; {"{}"}</code>
                  </button>
                  <button className="w-full p-3 text-left rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full border-2 border-muted-foreground/30 flex-shrink-0" />
                    <code className="text-sm">arrow function() {"{}"}</code>
                  </button>
                </div>

                <Button className="w-full mt-6 bg-gradient-to-r from-primary to-blue-600 text-white">
                  Siguiente pregunta
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 -top-4 -right-4 w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
