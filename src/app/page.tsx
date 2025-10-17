import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { Stats } from '@/components/sections/stats';
import { Details } from '@/components/sections/details';
import { PreviousWorks } from '@/components/sections/previous-works';
import { Gallery } from '@/components/sections/gallery';
import { LogoSection } from '@/components/sections/logo-section';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Separator className="my-12 bg-border/50 md:my-24" />
        <Details />
        <Separator className="my-12 bg-border/50 md:my-24" />
        <PreviousWorks />
        <Separator className="my-12 bg-border/50 md:my-24" />
        <Gallery />
        <Separator className="my-12 bg-border/50 md:my-24" />
        <LogoSection />
      </main>
      <Footer />
    </div>
  );
}
