import { ArrowRight, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCTA() {
  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary via-blue-600 to-secondary p-8 lg:p-16">
          {/* Background decorations */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full" />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Comenza tu transformacion hoy
            </h2>
            <p className="text-lg lg:text-xl text-white/80 mb-10 max-w-2xl mx-auto">
              Unite a mas de 50,000 estudiantes que ya estan construyendo el
              futuro que quieren. Tu primera leccion te espera.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-white/90 text-base px-8 shadow-lg"
              >
                Empezar gratis
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10 text-base px-8"
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Hablar con un asesor
              </Button>
            </div>

            <p className="text-white/60 text-sm mt-6">
              Sin tarjeta de credito. Cancela cuando quieras.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
