import { PageHeader } from "@/app/components/shared/PageHeader";
import { WEBSITE_SERVICES } from "@/lib/services";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function WebsiteDevelopmentPage() {
  return (
    <div className="space-y-16">
      <PageHeader
        title="Website Development"
        subtitle="From sleek landing pages to powerful custom web applications, we build digital experiences that perform and impress."
      />

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {WEBSITE_SERVICES.map((service) => (
          <Card key={service.name} className="glass-card group flex flex-col transition-all duration-300 hover:border-primary/80 hover:shadow-primary/20 hover:-translate-y-2">
            <CardHeader>
              <CardTitle className="text-2xl">{service.name}</CardTitle>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-end">
                <div className="mb-4">
                    <span className="text-4xl font-bold text-primary">
                        ${service.price}
                    </span>
                    {service.isBase && <span className="text-sm text-muted-foreground ml-1">+</span>}
                </div>
              <Button asChild className="w-full glowing-btn">
                <Link href={`/contact?service=Website - ${service.name}`}>
                    Request Service <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </section>
    </div>
  );
}
