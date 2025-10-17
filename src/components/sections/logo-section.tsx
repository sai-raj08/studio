import { LogoGenerator } from "@/components/logo-generator";

export function LogoSection() {
  return (
    <section id="logo-generator" className="bg-secondary py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            AI-Powered Logo Design
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Witness the power of generative AI. Create a unique logo for Nethra Private Limited with a single click.
          </p>
        </div>
        <LogoGenerator />
      </div>
    </section>
  );
}
