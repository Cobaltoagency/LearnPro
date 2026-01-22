import { GraduationCap, Twitter, Linkedin, Instagram, Youtube } from "lucide-react";

const footerLinks = {
  producto: [
    { label: "Cursos", href: "#cursos" },
    { label: "Rutas de aprendizaje", href: "#" },
    { label: "Certificados", href: "#" },
    { label: "Para empresas", href: "#empresas" },
    { label: "Precios", href: "#planes" },
  ],
  recursos: [
    { label: "Blog", href: "#" },
    { label: "Guias gratuitas", href: "#" },
    { label: "Webinars", href: "#" },
    { label: "Comunidad", href: "#" },
    { label: "Eventos", href: "#" },
  ],
  soporte: [
    { label: "Centro de ayuda", href: "#" },
    { label: "Contacto", href: "#" },
    { label: "FAQ", href: "#soporte" },
    { label: "Estado del servicio", href: "#" },
  ],
  legal: [
    { label: "Terminos de servicio", href: "#" },
    { label: "Politica de privacidad", href: "#" },
    { label: "Politica de cookies", href: "#" },
    { label: "Politica de reembolso", href: "#" },
  ],
};

const socialLinks = [
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12 mb-12">
          {/* Logo and description */}
          <div className="col-span-2">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-background">
                EduLearn <span className="text-primary">Pro</span>
              </span>
            </a>
            <p className="text-background/70 mb-6 max-w-xs">
              La plataforma de aprendizaje online que te lleva de principiante a
              profesional con rutas guiadas y progreso medible.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-background/10 flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Producto */}
          <div>
            <h4 className="font-semibold text-background mb-4">Producto</h4>
            <ul className="space-y-3">
              {footerLinks.producto.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h4 className="font-semibold text-background mb-4">Recursos</h4>
            <ul className="space-y-3">
              {footerLinks.recursos.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Soporte */}
          <div>
            <h4 className="font-semibold text-background mb-4">Soporte</h4>
            <ul className="space-y-3">
              {footerLinks.soporte.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-background mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-background/50 text-sm">
            © {new Date().getFullYear()} EduLearn Pro. Todos los derechos
            reservados.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-background/50 text-sm">
              Hecho con amor en Latinoamerica
            </span>
            <span className="text-lg">🌎</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
