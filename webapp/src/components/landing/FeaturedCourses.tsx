import { useState } from "react";
import { Star, Clock, Users, Folder, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type CourseCategory = "todos" | "programacion" | "diseno" | "negocios" | "idiomas";

interface Course {
  id: number;
  title: string;
  category: CourseCategory;
  level: string;
  levelColor: string;
  duration: string;
  rating: number;
  students: number;
  hasProject: boolean;
  image: string;
}

const courses: Course[] = [
  {
    id: 1,
    title: "JavaScript Moderno: De Cero a Experto",
    category: "programacion",
    level: "Principiante",
    levelColor: "bg-emerald-100 text-emerald-700",
    duration: "40 horas",
    rating: 4.9,
    students: 12500,
    hasProject: true,
    image: "https://images.composerapi.com/019bde66-7266-717a-bb35-c08a7b6fc414/assets/images/unnamed_1768962833026_019bde66-ba82-7489-a727-ab41f9aa637f.jpg",
  },
  {
    id: 2,
    title: "Python para Data Science",
    category: "programacion",
    level: "Intermedio",
    levelColor: "bg-blue-100 text-blue-700",
    duration: "35 horas",
    rating: 4.8,
    students: 9800,
    hasProject: true,
    image: "https://images.composerapi.com/019bde66-7266-717a-bb35-c08a7b6fc414/assets/images/unnamed__2__1768962830589_019bde66-b0fd-709b-9adc-02e467faa8d1.jpg",
  },
  {
    id: 3,
    title: "UX Design: Diseña Experiencias",
    category: "diseno",
    level: "Principiante",
    levelColor: "bg-emerald-100 text-emerald-700",
    duration: "28 horas",
    rating: 4.9,
    students: 7200,
    hasProject: true,
    image: "https://images.composerapi.com/019bde66-7266-717a-bb35-c08a7b6fc414/assets/images/unnamed__1__1768962831884_019bde66-b60c-7287-9baf-a3d02792e474.jpg",
  },
  {
    id: 4,
    title: "Data Science: Analisis Avanzado",
    category: "programacion",
    level: "Avanzado",
    levelColor: "bg-violet-100 text-violet-700",
    duration: "50 horas",
    rating: 4.7,
    students: 5600,
    hasProject: true,
    image: "https://images.composerapi.com/019bde66-7266-717a-bb35-c08a7b6fc414/assets/images/unnamed_1768962833026_019bde66-ba82-7489-a727-ab41f9aa637f.jpg",
  },
  {
    id: 5,
    title: "Marketing Digital Completo",
    category: "negocios",
    level: "Principiante",
    levelColor: "bg-emerald-100 text-emerald-700",
    duration: "32 horas",
    rating: 4.8,
    students: 11200,
    hasProject: true,
    image: "https://images.composerapi.com/019bde66-7266-717a-bb35-c08a7b6fc414/assets/images/unnamed__2__1768962830589_019bde66-b0fd-709b-9adc-02e467faa8d1.jpg",
  },
  {
    id: 6,
    title: "Ingles para Negocios",
    category: "idiomas",
    level: "Intermedio",
    levelColor: "bg-blue-100 text-blue-700",
    duration: "45 horas",
    rating: 4.9,
    students: 8900,
    hasProject: false,
    image: "https://images.composerapi.com/019bde66-7266-717a-bb35-c08a7b6fc414/assets/images/unnamed__1__1768962831884_019bde66-b60c-7287-9baf-a3d02792e474.jpg",
  },
];

const categories = [
  { value: "todos", label: "Todos" },
  { value: "programacion", label: "Programacion" },
  { value: "diseno", label: "Diseno" },
  { value: "negocios", label: "Negocios" },
  { value: "idiomas", label: "Idiomas" },
];

export function FeaturedCourses() {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>("todos");

  const filteredCourses =
    activeCategory === "todos"
      ? courses
      : courses.filter((course) => course.category === activeCategory);

  return (
    <section id="cursos" className="py-20 lg:py-32 bg-gradient-section">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 bg-secondary/10 text-secondary text-sm font-medium rounded-full mb-4">
            Catalogo de cursos
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Cursos diseñados para{" "}
            <span className="text-gradient-primary">tu crecimiento</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Explora nuestra biblioteca de cursos actualizados, creados por
            expertos de la industria.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <Tabs
            value={activeCategory}
            onValueChange={(value) => setActiveCategory(value as CourseCategory)}
          >
            <TabsList className="bg-muted/50 p-1 h-auto flex-wrap">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat.value}
                  value={cat.value}
                  className="px-4 py-2 data-[state=active]:bg-white data-[state=active]:shadow-sm"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </div>

        {/* Course Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {filteredCourses.map((course) => (
            <div
              key={course.id}
              className="group bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                {course.hasProject && (
                  <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground">
                    <Folder className="w-3 h-3 mr-1" />
                    Proyecto incluido
                  </Badge>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary" className={course.levelColor}>
                    {course.level}
                  </Badge>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {course.duration}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                  {course.title}
                </h3>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold text-foreground">
                      {course.rating}
                    </span>
                  </div>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" />
                    {course.students.toLocaleString()} estudiantes
                  </span>
                </div>

                <Button
                  variant="outline"
                  className="w-full group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all"
                >
                  Ver curso
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center">
          <Button variant="outline" size="lg" className="px-8">
            Ver todos los cursos
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}
