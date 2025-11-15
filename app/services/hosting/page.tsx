import { PageHeader } from "@/app/components/shared/PageHeader";
import { HOSTING_SERVICES } from "@/lib/services";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Globe, Server, Bot, Cpu } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const hostingCategories = [
    { 
        category: 'Website', 
        icon: Globe, 
        plans: [HOSTING_SERVICES.website],
        description: HOSTING_SERVICES.website.description,
    },
    { 
        category: 'Minecraft', 
        icon: Server,
        plans: HOSTING_SERVICES.minecraft,
        description: "Optimized for smooth Minecraft gameplay."
    },
    { 
        category: 'Discord Bot', 
        icon: Bot, 
        plans: [HOSTING_SERVICES.discord],
        description: HOSTING_SERVICES.discord.description,
    },
    { 
        category: 'VPS', 
        icon: Cpu, 
        plans: [HOSTING_SERVICES.vps],
        description: HOSTING_SERVICES.vps.description,
    },
];

export default function HostingPage() {
  return (
    <div className="space-y-16">
      <PageHeader
        title="Hosting Services"
        subtitle="Fast, reliable, and secure hosting solutions for your websites, game servers, and bots, available 24/7."
      />

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {hostingCategories.map((cat) => (
          <Card key={cat.category} className="glass-card glowing-border flex flex-col">
            <CardHeader>
               <div className="flex items-center gap-4 mb-2">
                 <cat.icon className="h-8 w-8 text-primary" />
                 <CardTitle className="text-2xl">{cat.category} Hosting</CardTitle>
               </div>
               <CardDescription>{cat.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col">
              <ul className="space-y-3 flex-grow">
                {cat.plans.map((plan) => (
                  <li key={plan.name} className="flex justify-between items-center p-3 bg-card/50 rounded-lg">
                    <span>{plan.name}</span>
                    <span className="font-mono font-semibold text-primary">
                      ${plan.price}
                      <span className="text-xs text-muted-foreground">{plan.unit}</span>
                      {plan.isBase && <span className="text-xs text-muted-foreground">+</span>}
                    </span>
                  </li>
                ))}
              </ul>
              <Button asChild className="w-full glowing-btn mt-6">
                <Link href={`/contact?service=Hosting - ${cat.plans[0].name}`}>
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
