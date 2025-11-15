import { PageHeader } from "@/app/components/shared/PageHeader";
import { DISCORD_SERVICES } from "@/lib/services";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function DiscordServicesPage() {
  return (
    <div className="space-y-16">
      <PageHeader
        title="Discord Services"
        subtitle="Custom bots and server templates to enhance your community. From moderation to full server setups, we've got you covered."
      />

      <section className="space-y-12">
        <div>
          <h2 className="text-3xl font-bold text-center text-primary mb-2">Custom Discord Bots</h2>
          <p className="text-center text-muted-foreground">Powerful bots to automate, entertain, and manage your server.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DISCORD_SERVICES.bots.map((service) => (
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
                    <Link href={`/contact?service=Discord Bot - ${service.name}`}>
                      Request Service <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>
      </section>

      <section className="space-y-12">
         <div>
          <h2 className="text-3xl font-bold text-center text-accent mb-2">Discord Server Templates</h2>
          <p className="text-center text-muted-foreground">Professionally designed server layouts, ready for instant deployment.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {DISCORD_SERVICES.templates.map((service) => (
              <Card key={service.name} className="glass-card group flex flex-col transition-all duration-300 hover:border-accent/80 hover:shadow-accent/20 hover:-translate-y-2">
                <CardHeader>
                  <CardTitle className="text-2xl">{service.name}</CardTitle>
                   <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-end">
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-accent">
                        ${service.price}
                    </span>
                    {service.isBase && <span className="text-sm text-muted-foreground ml-1">+</span>}
                  </div>
                  <Button asChild className="w-full glowing-accent-btn">
                     <Link href={`/contact?service=Discord Template - ${service.name}`}>
                        Request Service <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
        </div>
      </section>
    </div>
  );
}
