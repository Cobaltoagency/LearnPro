import { useState } from "react";
import {
  Sparkles,
  TrendingUp,
  Briefcase,
  Building2,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const segments = [
  {
    id: "principiantes",
    icon: Sparkles,
    title: "Principiantes",
    subtitle: "Empeza desde cero",
    description:
      "Nunca programaste o diseñaste? No importa. Nuestras rutas para principiantes te llevan de la mano desde los conceptos mas basicos.",
    benefits: [
      "Rutas paso a paso sin conocimientos previos",
      "Explicaciones claras y ejercicios guiados",
      "Comunidad de apoyo para resolver dudas",
      "Proyectos simples para ganar confianza",
    ],
    cta: "Empezar desde cero",
    color: "primary",
  },
  {
    id: "intermedios",
    icon: TrendingUp,
    title: "Intermedios",
    subtitle: "Lleva tus skills al siguiente nivel",
    description:
      "Ya tenes conocimientos basicos? Profundiza con cursos avanzados, proyectos complejos y especializaciones que te destacan.",
    benefits: [
      "Cursos de nivel intermedio y avanzado",
      "Proyectos desafiantes para tu portfolio",
      "Especializaciones en tecnologias de demanda",
      "Code reviews y feedback de expertos",
    ],
    cta: "Subir de nivel",
    color: "secondary",
  },
  {
    id: "profesionales",
    icon: Briefcase,
    title: "Profesionales",
    subtitle: "Mantente actualizado",
    description:
      "Sos profesional y queres estar al dia? Accede a contenido actualizado sobre las ultimas tecnologias y tendencias de la industria.",
    benefits: [
      "Contenido sobre nuevas tecnologias",
      "Certificaciones reconocidas",
      "Networking con otros profesionales",
      "Webinars exclusivos con expertos",
    ],
    cta: "Actualizar skills",
    color: "accent",
  },
  {
    id: "empresas",
    icon: Building2,
    title: "Equipos y Empresas",
    subtitle: "Capacita a tu equipo",
    description:
      "Necesitas capacitar a tu equipo? Ofrecemos planes empresariales con dashboards de progreso, reportes y contenido personalizado.",
    benefits: [
      "Dashboard de administracion de equipo",
      "Reportes de progreso por empleado",
      "Rutas personalizadas por rol",
      "Soporte prioritario y account manager",
    ],
    cta: "Hablar con ventas",
    color: "primary",
  },
];

export function ForWho() {
  const [activeTab, setActiveTab] = useState("principiantes");

  return (
    <section id="empresas" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Para todos los niveles
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Una plataforma para{" "}
            <span className="text-gradient-primary">cada etapa</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            No importa tu nivel actual, tenemos el contenido y las herramientas
            para ayudarte a crecer.
          </p>
        </div>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
        >
          <TabsList className="w-full max-w-2xl mx-auto mb-12 bg-muted/50 p-1 h-auto grid grid-cols-2 sm:grid-cols-4 gap-1">
            {segments.map((segment) => (
              <TabsTrigger
                key={segment.id}
                value={segment.id}
                className="flex flex-col items-center gap-1 py-3 px-4 data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                <segment.icon className="w-5 h-5" />
                <span className="text-sm font-medium">{segment.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {segments.map((segment) => (
            <TabsContent key={segment.id} value={segment.id}>
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Content */}
                <div>
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4 ${
                      segment.color === "primary"
                        ? "bg-primary/10 text-primary"
                        : segment.color === "secondary"
                        ? "bg-secondary/10 text-secondary"
                        : "bg-accent/10 text-accent"
                    }`}
                  >
                    <segment.icon className="w-4 h-4" />
                    {segment.subtitle}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                    {segment.title}
                  </h3>

                  <p className="text-lg text-muted-foreground mb-8">
                    {segment.description}
                  </p>

                  <ul className="space-y-4 mb-8">
                    {segment.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-foreground">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <Button
                    size="lg"
                    className={`px-8 ${
                      segment.color === "primary"
                        ? "bg-gradient-to-r from-primary to-blue-600 text-white"
                        : segment.color === "secondary"
                        ? "bg-secondary text-white"
                        : "bg-accent text-white"
                    }`}
                  >
                    {segment.cta}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>

                {/* Visual */}
                <div className="relative">
                  <div
                    className={`aspect-square max-w-md mx-auto rounded-3xl p-8 ${
                      segment.color === "primary"
                        ? "bg-gradient-to-br from-primary/10 to-blue-500/10"
                        : segment.color === "secondary"
                        ? "bg-gradient-to-br from-secondary/10 to-violet-500/10"
                        : "bg-gradient-to-br from-accent/10 to-emerald-500/10"
                    }`}
                  >
                    <div className="w-full h-full rounded-2xl bg-card border border-border shadow-lg flex flex-col items-center justify-center p-8">
                      <div
                        className={`w-24 h-24 rounded-2xl flex items-center justify-center mb-6 ${
                          segment.color === "primary"
                            ? "bg-primary/10 text-primary"
                            : segment.color === "secondary"
                            ? "bg-secondary/10 text-secondary"
                            : "bg-accent/10 text-accent"
                        }`}
                      >
                        <segment.icon className="w-12 h-12" />
                      </div>
                      <h4 className="text-xl font-bold text-foreground mb-2 text-center">
                        {segment.title}
                      </h4>
                      <p className="text-muted-foreground text-center text-sm">
                        {segment.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
