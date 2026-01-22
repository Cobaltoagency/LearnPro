import {
  Navbar,
  Hero,
  HowItWorks,
  FeaturedCourses,
  InteractivityShowcase,
  ProgressMotivation,
  ForWho,
  Testimonials,
  Pricing,
  FAQ,
  FinalCTA,
  Footer,
} from "@/components/landing";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <FeaturedCourses />
        <InteractivityShowcase />
        <ProgressMotivation />
        <ForWho />
        <Testimonials />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
