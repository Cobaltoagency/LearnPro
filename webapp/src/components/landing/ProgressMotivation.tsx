import {
  TrendingUp,
  Flame,
  Target,
  Award,
  ChevronRight,
  Play,
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

const badges = [
  { name: "Primera leccion", icon: "🎯", earned: true },
  { name: "Racha de 7 dias", icon: "🔥", earned: true },
  { name: "Proyecto completado", icon: "🏆", earned: true },
  { name: "Quiz perfecto", icon: "⭐", earned: false },
];

export function ProgressMotivation() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-section">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Dashboard Mockup */}
          <div className="order-2 lg:order-1 relative">
            <div className="bg-card rounded-2xl border border-border shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-primary to-blue-600 p-6 text-white">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-white/80 text-sm">Bienvenido de vuelta</p>
                    <h3 className="text-xl font-bold">Maria Garcia</h3>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-2xl">
                    👩‍💻
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-300" />
                    <span className="font-semibold">12 dias</span>
                    <span className="text-white/70 text-sm">racha</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-emerald-300" />
                    <span className="font-semibold">85%</span>
                    <span className="text-white/70 text-sm">meta semanal</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Current Course Progress */}
                <div className="bg-muted/30 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium text-foreground">
                      JavaScript Moderno
                    </span>
                    <span className="text-sm text-primary font-semibold">
                      67% completado
                    </span>
                  </div>
                  <Progress value={67} className="h-2 mb-3" />
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Modulo 4 de 6</span>
                    <span>~3 horas restantes</span>
                  </div>
                </div>

                {/* Weekly Goals */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4 text-primary" />
                    Metas semanales
                  </h4>
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-muted/30 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-foreground">
                        5/7
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Lecciones
                      </div>
                    </div>
                    <div className="bg-muted/30 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-foreground">
                        3/4
                      </div>
                      <div className="text-xs text-muted-foreground">Quizzes</div>
                    </div>
                    <div className="bg-muted/30 rounded-lg p-3 text-center">
                      <div className="text-2xl font-bold text-accent">2h</div>
                      <div className="text-xs text-muted-foreground">
                        Estudiado
                      </div>
                    </div>
                  </div>
                </div>

                {/* Badges */}
                <div>
                  <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                    <Award className="w-4 h-4 text-secondary" />
                    Insignias obtenidas
                  </h4>
                  <div className="flex gap-3">
                    {badges.map((badge, index) => (
                      <div
                        key={index}
                        className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${
                          badge.earned
                            ? "bg-secondary/10"
                            : "bg-muted/30 opacity-40"
                        }`}
                        title={badge.name}
                      >
                        {badge.icon}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommended Next */}
                <div className="border border-border rounded-xl p-4 hover:border-primary/30 transition-colors cursor-pointer">
                  <Badge className="bg-accent/10 text-accent mb-2">
                    Proximo paso
                  </Badge>
                  <div className="flex items-center justify-between">
                    <div>
                      <h5 className="font-medium text-foreground">
                        Leccion 15: Promesas y Async/Await
                      </h5>
                      <p className="text-sm text-muted-foreground">
                        25 min • Video + Quiz
                      </p>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/90 transition-colors">
                      <Play className="w-4 h-4 ml-0.5" fill="white" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative */}
            <div className="absolute -z-10 -bottom-4 -left-4 w-full h-full bg-gradient-to-br from-secondary/20 to-accent/20 rounded-2xl" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary text-sm font-medium rounded-full mb-4">
              Seguimiento personalizado
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Tu progreso,{" "}
              <span className="text-gradient-primary">siempre visible</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Visualiza tu avance en tiempo real, celebra tus logros y mantene
              la motivacion con un sistema de progreso diseñado para que nunca
              abandones.
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Dashboard personalizado
                  </h3>
                  <p className="text-muted-foreground">
                    Ve exactamente donde estas y cuanto te falta para completar
                    cada curso y ruta.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center flex-shrink-0">
                  <Flame className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Sistema de rachas
                  </h3>
                  <p className="text-muted-foreground">
                    Mantene tu racha diaria y desbloquea recompensas por tu
                    consistencia.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Insignias y certificados
                  </h3>
                  <p className="text-muted-foreground">
                    Gana insignias por logros y obtene certificados verificables
                    al completar cursos.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-card rounded-xl border border-border">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                  <TrendingUp className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-foreground">80%</div>
                  <p className="text-muted-foreground">
                    de nuestros estudiantes completan sus cursos gracias al
                    seguimiento
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
