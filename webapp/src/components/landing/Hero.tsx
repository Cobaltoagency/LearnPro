import { ArrowRight, Users, BookOpen, Award, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { icon: Users, value: "+50,000", label: "estudiantes" },
  { icon: BookOpen, value: "+200", label: "cursos" },
  { icon: Award, value: "Certificados", label: "verificables" },
  { icon: Building2, value: "+100", label: "empresas confian" },
];

export function Hero() {
  return (
    <section className="relative min-h-screen pt-20 lg:pt-24 overflow-hidden bg-gradient-hero">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-6rem)]">
          {/* Content */}
          <div className="flex flex-col justify-center py-12 lg:py-0">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium w-fit mb-6 animate-fade-up"
            >
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              Nuevo: Rutas de aprendizaje personalizadas con IA
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground mb-6 animate-fade-up"
              style={{ animationDelay: "100ms" }}
            >
              Aprende habilidades reales con{" "}
              <span className="text-gradient-primary">rutas guiadas</span> y
              progreso medible
            </h1>

            <p
              className="text-lg lg:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl animate-fade-up"
              style={{ animationDelay: "200ms" }}
            >
              La plataforma de aprendizaje online que te lleva de principiante a
              profesional con cursos interactivos, proyectos practicos y
              seguimiento personalizado
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up"
              style={{ animationDelay: "300ms" }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary text-white text-base px-8 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
              >
                Empezar gratis
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base px-8 border-2"
              >
                Ver cursos
              </Button>
            </div>

            {/* Stats */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 animate-fade-up"
              style={{ animationDelay: "400ms" }}
            >
              {stats.map((stat, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-lg font-bold text-foreground">
                      {stat.value}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div
            className="relative hidden lg:block animate-scale-in"
            style={{ animationDelay: "200ms" }}
          >
            <div className="relative">
              {/* Main image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/20">
                <img
                  src="https://images.composerapi.com/019bde66-7266-717a-bb35-c08a7b6fc414/assets/images/unnamed__1__1768962831884_019bde66-b60c-7287-9baf-a3d02792e474.jpg"
                  alt="Estudiantes aprendiendo en EduLearn Pro"
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
              </div>

              {/* Floating cards */}
              <div
                className="absolute -top-4 -right-4 bg-white rounded-xl p-4 shadow-xl border border-border animate-float"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <Award className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      Certificado obtenido
                    </div>
                    <div className="text-xs text-muted-foreground">
                      JavaScript Avanzado
                    </div>
                  </div>
                </div>
              </div>

              <div
                className="absolute -bottom-4 -left-4 bg-white rounded-xl p-4 shadow-xl border border-border animate-float"
                style={{ animationDelay: "500ms" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
                    87%
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-foreground">
                      Progreso del curso
                    </div>
                    <div className="text-xs text-muted-foreground">
                      3 lecciones restantes
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 120L60 110C120 100 240 80 360 75C480 70 600 80 720 85C840 90 960 90 1080 85C1200 80 1320 70 1380 65L1440 60V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
}
