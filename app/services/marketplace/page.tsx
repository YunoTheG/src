import { PageHeader } from "@/app/components/shared/PageHeader";
import { MARKETPLACE_SERVICES } from "@/lib/services";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Brush, Image as ImageIcon, PenTool, LayoutTemplate, Palette } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const getIcon = (name: string) => {
    if (name.includes('Logo')) return Brush;
    if (name.includes('Banner')) return ImageIcon;
    if (name.includes('Kit')) return Palette;
    if (name.includes('Thumbnail')) return LayoutTemplate;
    if (name.includes('Mockup')) return PenTool;
    return Brush;
}

export default function MarketplacePage() {
  return (
    <div className="space-y-16">
      <PageHeader
        title="Marketplace"
        subtitle="High-quality digital assets to give your project a professional look and feel, delivered fast."
      />

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MARKETPLACE_SERVICES.map((service) => {
            const Icon = getIcon(service.name);
            return (
                <Card key={service.name} className="glass-card group flex flex-col transition-all duration-300 hover:border-primary/80 hover:shadow-primary/20 hover:-translate-y-2">
                    <CardHeader>
                        <div className="flex justify-between items-start gap-4">
                            <CardTitle className="text-2xl">{service.name}</CardTitle>
                            <Icon className="h-8 w-8 text-primary flex-shrink-0"/>
                        </div>
                        <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col justify-end">
                        <div className="text-center my-4">
                            <span className="text-4xl font-bold text-primary">${service.price}</span>
                        </div>
                        <Button asChild className="w-full glowing-btn">
                            <Link href={`/contact?service=Marketplace - ${service.name}`}>
                                Request Service <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            )
        })}
        </div>
      </section>
    </div>
  );
}
