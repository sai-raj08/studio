"use client";

import { useState } from "react";
import Image from "next/image";
import { generateCompanyLogo } from "@/ai/flows/generate-company-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { Skeleton } from "./ui/skeleton";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";

export function LogoGenerator() {
  const [logoDataUri, setLogoDataUri] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [logoDescription, setLogoDescription] = useState(
    "A modern, minimalist logo for Nethra Private Limited, featuring a stylized sun with prominent sun rays. The color palette should be warm, using vibrant shades of orange and yellow to evoke energy and optimism."
  );
  const { toast } = useToast();

  const handleGenerateLogo = async () => {
    if (!logoDescription) {
      toast({
        title: "Description required",
        description: "Please enter a description for the logo.",
        variant: "destructive",
      });
      return;
    }
    setIsLoading(true);
    setLogoDataUri(null);
    try {
      const result = await generateCompanyLogo({
        companyName: "Nethra Private Limited",
        logoDescription: logoDescription,
      });
      setLogoDataUri(result.logoDataUri);
    } catch (error) {
      console.error("Logo generation failed:", error);
      toast({
        title: "Error",
        description: "Failed to generate logo. Please try again.",
        variant: "destructive",
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="w-full max-w-md space-y-2">
        <Label htmlFor="logo-description" className="font-headline">
          Logo Description
        </Label>
        <Textarea
          id="logo-description"
          placeholder="Describe the logo you want to generate..."
          value={logoDescription}
          onChange={(e) => setLogoDescription(e.target.value)}
          rows={3}
          className="bg-background"
        />
      </div>

      <Button
        onClick={handleGenerateLogo}
        disabled={isLoading}
        size="lg"
        className="font-headline"
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Generating...
          </>
        ) : (
          "Generate Company Logo with AI"
        )}
      </Button>

      <Card className="w-full max-w-md overflow-hidden shadow-lg">
        <CardContent className="p-0">
          <div className="aspect-square w-full flex items-center justify-center bg-muted/30">
            {isLoading ? (
              <Skeleton className="h-full w-full" />
            ) : logoDataUri ? (
              <Image
                src={logoDataUri}
                alt="Generated Nethra Private Limited Logo"
                width={512}
                height={512}
                className="object-contain"
              />
            ) : (
              <div className="text-center text-muted-foreground p-8">
                <p>Enter a description and click the button to generate a unique logo.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
