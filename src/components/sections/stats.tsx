import { Star } from "lucide-react";

export function Stats() {
  return (
    <section id="stats" className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4 text-center">
        <div className="flex justify-center items-center gap-2">
            <Star className="w-6 h-6 text-yellow-300" fill="currentColor" />
            <Star className="w-6 h-6 text-yellow-300" fill="currentColor" />
            <Star className="w-6 h-6 text-yellow-300" fill="currentColor" />
            <Star className="w-6 h-6 text-yellow-300" fill="currentColor" />
            <Star className="w-6 h-6 text-yellow-300" fill="currentColor" />
        </div>
        <p className="font-headline text-2xl md:text-3xl font-semibold mt-4 max-w-3xl mx-auto">
          "One of the most prestigious companies in India"
        </p>
        <p className="mt-2 text-sm text-primary-foreground/80">- Industry Review Weekly</p>
      </div>
    </section>
  );
}
