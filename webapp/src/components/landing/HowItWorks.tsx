import { Map, BookOpen, Trophy, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const steps = [
  {
    number: "01",
    icon: Map,
    title: "Elegi tu ruta",
    description:
      "Selecciona entre rutas de aprendizaje personalizadas segun tus objetivos profesionales y nivel actual. Nuestro sistema te recomienda el mejor camino.",
    color: "primary",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Aprende con lecciones interactivas",
    description:
      "Videos de alta calidad, quizzes para reforzar conceptos y proyectos practicos que te preparan para el mundo real. Aprende haciendo.",
    color: "secondary",
  },
  {
    number: "03",
    icon: Trophy,
    title: "Medi tu progreso y certifica",
    description:
      "Dashboard de progreso en tiempo real, insignias por logros y certificados verificables que puedes compartir con empleadores.",
    color: "accent",
  },
];

export function HowItWorks() {
  return (
    <section id="como-funciona" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Como funciona
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Tu camino al exito en{" "}
            <span className="text-gradient-primary">3 simples pasos</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Diseñamos un proceso de aprendizaje efectivo que te mantiene
            motivado y enfocado en tus objetivos.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {steps.map((step, index) => (
            <div
              key={index}
              className="relative group"
            >
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-full h-0.5 bg-gradient-to-r from-border to-transparent" />
              )}

              <div className="relative bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                {/* Number badge */}
                <div className="absolute -top-4 left-8 px-3 py-1 bg-primary text-primary-foreground text-sm font-bold rounded-full">
                  {step.number}
                </div>

                {/* Icon */}
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                    step.color === "primary"
                      ? "bg-primary/10 text-primary"
                      : step.color === "secondary"
                      ? "bg-secondary/10 text-secondary"
                      : "bg-accent/10 text-accent"
                  }`}
                >
                  <step.icon className="w-8 h-8" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary text-white px-8 shadow-lg shadow-primary/25"
          >
            Comenzar mi ruta
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
