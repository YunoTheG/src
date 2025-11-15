import { PageHeader } from "@/app/components/shared/PageHeader";
import { MINECRAFT_SERVICES } from "@/lib/services";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function MinecraftPage() {
  return (
    <div className="space-y-16">
      <PageHeader
        title="Minecraft Server Services"
        subtitle="Power up your Minecraft experience with our professional server setups, configurations, and optimizations."
      />

      <section className="space-y-12">
        <div>
          <h2 className="text-3xl font-bold text-center text-primary mb-2">Full Server Setups</h2>
          <p className="text-center text-muted-foreground">Ready-to-play server packages, fully configured and optimized.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MINECRAFT_SERVICES.setups.map((service) => (
              <Card key={service.name} className="glass-card group flex flex-col transition-all duration-300 hover:border-primary/80 hover:shadow-primary/20 hover:-translate-y-2">
                <CardHeader>
                  <CardTitle className="text-2xl">{service.name}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-end">
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-primary">${service.price}</span>
                  </div>
                  <Button asChild className="w-full glowing-btn">
                     <Link href={`/contact?service=Minecraft - ${service.name}`}>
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
          <h2 className="text-3xl font-bold text-center text-accent mb-2">Add-ons & Extras</h2>
          <p className="text-center text-muted-foreground">Customize your server further with these powerful additions.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MINECRAFT_SERVICES.addons.map((service) => (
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
                    {service.unit && <span className="text-sm text-muted-foreground ml-1">{service.unit}</span>}
                    {service.isBase && <span className="text-sm text-muted-foreground ml-1">+</span>}
                  </div>
                  <Button asChild className="w-full glowing-accent-btn">
                     <Link href={`/contact?service=Minecraft - ${service.name}`}>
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
