import Image from "next/image";
import { previousWorks } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function PreviousWorks() {
  const workImages = new Map(
    PlaceHolderImages.filter((img) => img.id.startsWith("previous-work-")).map(
      (img) => [img.id, img]
    )
  );

  return (
    <section id="previous-works" className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <Badge variant="outline" className="mb-4">Our Portfolio</Badge>
        <h2 className="font-headline text-3xl md:text-4xl font-bold">
          Our Previous Works
        </h2>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          A showcase of our commitment to excellence and innovation in every project we undertake.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {previousWorks.map((work) => {
          const image = workImages.get(work.id);
          return (
            <Card key={work.id} className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
              {image && (
                <div className="overflow-hidden">
                  <Image
                    src={image.imageUrl}
                    alt={work.title}
                    width={600}
                    height={400}
                    data-ai-hint={image.imageHint}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <CardHeader>
                <CardTitle className="font-headline">{work.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{work.description}</CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
