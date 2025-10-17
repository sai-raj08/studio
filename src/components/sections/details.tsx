import { companyDetails } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Building2, User } from "lucide-react";

const iconMap = {
  MapPin: <MapPin className="h-8 w-8 text-primary" />,
  Building2: <Building2 className="h-8 w-8 text-primary" />,
  User: <User className="h-8 w-8 text-primary" />,
};

export function Details() {
  return (
    <section id="details" className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">
          Company Details
        </h2>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Our operational footprint and the leadership that guides us.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {companyDetails.map((detail, index) => (
          <Card key={index} className="text-center shadow-md hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <div className="flex justify-center mb-4">
                {iconMap[detail.icon as keyof typeof iconMap]}
              </div>
              <CardTitle className="font-headline">{detail.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{detail.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
