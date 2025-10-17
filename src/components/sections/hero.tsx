import { Button } from "@/components/ui/button";
import { Phone, Mail } from "lucide-react";
import Link from "next/link";
import Image from 'next/image';
import { PlaceHolderImages } from "@/lib/placeholder-images";


export function Hero() {
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile-picture');

  return (
    <section id="home" className="relative text-center py-20 md:py-32 bg-secondary">
      <div className="container mx-auto px-4 z-10 flex flex-col items-center">
        {profileImage && (
            <Image
                src={profileImage.imageUrl}
                alt={profileImage.description}
                width={150}
                height={150}
                data-ai-hint={profileImage.imageHint}
                className="rounded-full mb-6 shadow-lg"
            />
        )}
        <h1 className="font-headline text-4xl md:text-6xl font-bold text-primary">
          Chalagonda Sai Raj Reddy
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-foreground">
          Welcome to the professional portfolio of Nethra Private Limited. We turn visions into reality with precision and passion.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <div className="flex items-center gap-2 text-lg">
            <Phone className="w-5 h-5 text-accent" />
            <span>123-456-7891</span>
          </div>
          <div className="flex items-center gap-2 text-lg">
            <Mail className="w-5 h-5 text-accent" />
            <a href="mailto:contact@nethra.co" className="hover:text-primary transition-colors">
              contact@nethra.co
            </a>
          </div>
        </div>
        <div className="mt-10">
          <Button asChild size="lg" className="font-headline">
            <Link href="#previous-works">View Our Work</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
