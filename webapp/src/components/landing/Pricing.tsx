import { Check, X, Sparkles, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "para siempre",
    description: "Perfecto para probar la plataforma",
    highlighted: false,
    features: [
      { text: "Acceso a 10 cursos basicos", included: true },
      { text: "Quizzes interactivos", included: true },
      { text: "Comunidad de estudiantes", included: true },
      { text: "Certificados verificables", included: false },
      { text: "Proyectos practicos", included: false },
      { text: "Tutor IA ilimitado", included: false },
      { text: "Soporte prioritario", included: false },
    ],
    cta: "Empezar gratis",
    ctaVariant: "outline" as const,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mes",
    description: "Todo lo que necesitas para aprender en serio",
    highlighted: true,
    badge: "Mas popular",
    features: [
      { text: "Acceso a todos los cursos (+200)", included: true },
      { text: "Quizzes interactivos", included: true },
      { text: "Comunidad de estudiantes", included: true },
      { text: "Certificados verificables", included: true },
      { text: "Proyectos practicos ilimitados", included: true },
      { text: "Tutor IA ilimitado", included: true },
      { text: "Soporte prioritario", included: false },
    ],
    cta: "Comenzar prueba gratis",
    ctaVariant: "default" as const,
  },
  {
    name: "Teams",
    price: "$99",
    period: "/mes por usuario",
    description: "Para equipos y empresas",
    highlighted: false,
    features: [
      { text: "Todo lo del plan Pro", included: true },
      { text: "Dashboard de administracion", included: true },
      { text: "Reportes de progreso", included: true },
      { text: "Rutas personalizadas", included: true },
      { text: "Facturacion unificada", included: true },
      { text: "Soporte prioritario 24/7", included: true },
      { text: "Account manager dedicado", included: true },
    ],
    cta: "Contactar ventas",
    ctaVariant: "outline" as const,
  },
];

export function Pricing() {
  return (
    <section id="planes" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary text-sm font-medium rounded-full mb-4">
            Planes y precios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Inveti en tu{" "}
            <span className="text-gradient-primary">futuro profesional</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Elige el plan que mejor se adapte a tus necesidades. Cancela cuando
            quieras.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "bg-gradient-to-b from-primary/5 to-secondary/5 border-2 border-primary shadow-xl"
                  : "bg-card border border-border"
              }`}
            >
              {/* Popular badge */}
              {plan.badge && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-secondary text-white px-4 py-1">
                  <Sparkles className="w-3 h-3 mr-1" />
                  {plan.badge}
                </Badge>
              )}

              {/* Plan icon */}
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  plan.name === "Free"
                    ? "bg-muted text-muted-foreground"
                    : plan.name === "Pro"
                    ? "bg-primary/10 text-primary"
                    : "bg-secondary/10 text-secondary"
                }`}
              >
                {plan.name === "Teams" ? (
                  <Building2 className="w-7 h-7" />
                ) : (
                  <span className="text-2xl font-bold">
                    {plan.name === "Free" ? "F" : "P"}
                  </span>
                )}
              </div>

              {/* Plan name and price */}
              <h3 className="text-xl font-bold text-foreground mb-2">
                {plan.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-bold text-foreground">
                  {plan.price}
                </span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>
              <p className="text-muted-foreground mb-6">{plan.description}</p>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                    ) : (
                      <X className="w-5 h-5 text-muted-foreground/50 flex-shrink-0 mt-0.5" />
                    )}
                    <span
                      className={
                        feature.included
                          ? "text-foreground"
                          : "text-muted-foreground/50"
                      }
                    >
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                className={`w-full ${
                  plan.highlighted
                    ? "bg-gradient-to-r from-primary to-blue-600 text-white shadow-lg shadow-primary/25"
                    : ""
                }`}
                variant={plan.ctaVariant}
                size="lg"
              >
                {plan.cta}
              </Button>
            </div>
          ))}
        </div>

        {/* Microcopy */}
        <p className="text-center text-sm text-muted-foreground mt-8">
          Cancela cuando quieras. Sin compromisos. Todos los precios en USD.
        </p>
      </div>
    </section>
  );
}
