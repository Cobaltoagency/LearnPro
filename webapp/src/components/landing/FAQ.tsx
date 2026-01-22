import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Cuanto tiempo necesito dedicar por semana?",
    answer:
      "Recomendamos dedicar entre 5 y 10 horas por semana para un progreso optimo. Sin embargo, la plataforma se adapta a tu ritmo: podes avanzar mas rapido si tenes mas tiempo disponible, o ir mas lento si tu agenda es ajustada. Las lecciones estan diseñadas en modulos cortos de 10-15 minutos para que puedas aprender en cualquier momento.",
  },
  {
    question: "Sirve para principiantes completos?",
    answer:
      "Absolutamente. Nuestras rutas para principiantes estan diseñadas pensando en personas que nunca programaron ni diseñaron antes. Empezamos desde los conceptos mas basicos y avanzamos gradualmente. Ademas, contas con nuestro Tutor IA disponible 24/7 para resolver cualquier duda que tengas en el camino.",
  },
  {
    question: "Los certificados tienen validez?",
    answer:
      "Si, nuestros certificados son verificables digitalmente y reconocidos por muchas empresas de tecnologia en Latinoamerica y el mundo. Cada certificado tiene un codigo unico que los empleadores pueden verificar en nuestra plataforma. Ademas, podes agregar los certificados directamente a tu perfil de LinkedIn.",
  },
  {
    question: "Puedo acceder offline?",
    answer:
      "Con el plan Pro, podes descargar lecciones en la app movil para verlas sin conexion a internet. Esto es ideal para quienes viajan o tienen conectividad intermitente. Los quizzes y proyectos requieren conexion para sincronizar tu progreso.",
  },
  {
    question: "Cual es la politica de cancelacion?",
    answer:
      "Podes cancelar tu suscripcion en cualquier momento desde tu panel de usuario. No hay penalidades ni cargos ocultos. Si cancelas, mantenes el acceso hasta el final del periodo facturado. Tambien ofrecemos una garantia de devolucion de 30 dias si no estas satisfecho con la plataforma.",
  },
  {
    question: "Hay soporte o comunidad?",
    answer:
      "Si, todos los planes incluyen acceso a nuestra comunidad de estudiantes donde podes hacer preguntas, compartir proyectos y conectar con otros aprendices. El plan Pro incluye ademas acceso al Tutor IA para respuestas instantaneas. El plan Teams tiene soporte prioritario 24/7 y un account manager dedicado.",
  },
];

export function FAQ() {
  return (
    <section id="soporte" className="py-20 lg:py-32 bg-gradient-section">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Preguntas frecuentes
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Resolvemos tus{" "}
            <span className="text-gradient-primary">dudas</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Encontra respuestas a las preguntas mas comunes sobre EduLearn Pro.
          </p>
        </div>

        {/* Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary/30 data-[state=open]:shadow-md transition-all"
              >
                <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline py-5">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            No encontras lo que buscas?
          </p>
          <a
            href="#"
            className="text-primary font-medium hover:underline inline-flex items-center gap-1"
          >
            Contactanos directamente
            <span className="text-lg">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
