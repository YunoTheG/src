import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, Code, ShoppingCart, Server, Star, Globe } from 'lucide-react';
import { ServiceRecommender } from '@/components/ai/ServiceRecommender';
import { NAV_LINKS } from '@/lib/services';

const serviceCategories = [
  { title: 'Websites', href: '/services/website-development', icon: Globe },
  { title: 'Minecraft', href: '/services/minecraft', icon: Server },
  { title: 'Discord', href: '/services/discord-bots', icon: Bot },
  { title: 'Hosting', href: '/services/hosting', icon: Code },
  { title: 'Marketplace', href: '/services/marketplace', icon: ShoppingCart },
  { title: 'Premium', href: '/services/premium', icon: Star },
];


export default function Home() {
  return (
    <div className="space-y-16 md:space-y-24">
      <section className="text-center pt-16 pb-12">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
          Flarebytes
        </h1>
        <p className="mt-4 text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
          Next-Gen Digital Service Studio
        </p>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground">
          Your one-stop solution for cutting-edge websites, robust game servers, custom bots, and premium digital assets.
        </p>
        <div className="mt-8 flex justify-center">
          <Button asChild className="glowing-btn px-8 py-6 text-lg">
            <Link href="#services">
              Explore Our Services <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="services" className="space-y-12">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Our Services</h2>
          <p className="mt-2 text-muted-foreground">Everything you need to bring your digital ideas to life.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCategories.map((service) => (
            <Card key={service.title} className="glass-card group flex flex-col transition-all duration-300 hover:border-primary/80 hover:shadow-primary/20 hover:-translate-y-2">
              <CardHeader className="flex-row items-center gap-4">
                <div className="p-3 bg-primary/10 border border-primary/30 rounded-lg">
                  <service.icon className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-end">
                <Button variant="ghost" asChild className="mt-4 self-start p-0 h-auto text-primary hover:text-primary">
                  <Link href={service.href}>
                    View Details <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <ServiceRecommender />
      </section>
    </div>
  );
}
