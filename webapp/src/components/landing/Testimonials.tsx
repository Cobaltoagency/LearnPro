import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Carlos Rodriguez",
    role: "Desarrollador Frontend",
    company: "Mercado Libre",
    avatar: "👨‍💻",
    quote:
      "Gracias a EduLearn Pro pude hacer la transicion de diseñador a desarrollador frontend. Los proyectos practicos me dieron la confianza para aplicar a mi trabajo actual.",
    rating: 5,
  },
  {
    id: 2,
    name: "Ana Martinez",
    role: "Data Scientist",
    company: "Globant",
    avatar: "👩‍🔬",
    quote:
      "La ruta de Data Science es increible. El sistema de seguimiento me mantuvo motivada y complete el curso en tiempo record. Ya estoy aplicando lo aprendido en mi trabajo.",
    rating: 5,
  },
  {
    id: 3,
    name: "Diego Lopez",
    role: "UX Designer",
    company: "Despegar",
    avatar: "👨‍🎨",
    quote:
      "Como principiante total, tenia miedo de no entender nada. Pero las explicaciones son tan claras que en 3 meses ya tenia mi primer trabajo como diseñador UX junior.",
    rating: 5,
  },
];

const stats = [
  { value: "95%", label: "tasa de satisfaccion" },
  { value: "80%", label: "completan sus cursos" },
  { value: "4.9/5", label: "calificacion promedio" },
  { value: "+50K", label: "estudiantes activos" },
];

export function Testimonials() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-section">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 bg-accent/10 text-accent text-sm font-medium rounded-full mb-4">
            Testimonios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Lo que dicen nuestros{" "}
            <span className="text-gradient-primary">estudiantes</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Miles de personas ya transformaron sus carreras con EduLearn Pro.
            Estas son sus historias.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-lg hover:border-primary/20 transition-all"
            >
              {/* Quote icon */}
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                <Quote className="w-6 h-6" />
              </div>

              {/* Quote */}
              <p className="text-foreground leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role} @ {testimonial.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-2xl p-8 lg:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
