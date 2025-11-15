import { PageHeader } from "@/app/components/shared/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InvestorContactForm } from "./_components/InvestorContactForm";
import { LineChart, Zap, Target } from "lucide-react";

const infoCards = [
    {
        icon: Target,
        title: "Onyx Vision",
        description: "Our vision at Onyx is to build a portfolio of innovative digital-first companies like Flarebytes, pushing the boundaries of technology and user experience to create lasting value in the digital economy."
    },
    {
        icon: LineChart,
        title: "Business Model",
        description: "Flarebytes operates on a flexible service-based model, offering one-time purchases, project-based work, and recurring subscriptions. This diversification ensures stable revenue streams and multiple avenues for growth."
    },
    {
        icon: Zap,
        title: "Portfolio",
        description: "As a new venture under Onyx, Flarebytes is our flagship digital services studio. We are actively developing our portfolio of successful projects and satisfied clients, demonstrating our capability and market potential."
    }
]

export default function InvestorPage() {
  return (
    <div className="space-y-16">
      <PageHeader
        title="Investor Relations"
        subtitle="Join us in building the future of digital services. Learn more about Onyx, our vision, and the investment opportunities within Flarebytes."
      />

      <section className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-8">
            {infoCards.map(card => (
                <Card key={card.title} className="glass-card">
                    <CardHeader className="flex-row items-center gap-4">
                        <card.icon className="h-8 w-8 text-primary" />
                        <CardTitle className="text-2xl">{card.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">{card.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>

        <Card className="glass-card glowing-border">
          <CardHeader>
            <CardTitle className="text-2xl">Contact for Investors</CardTitle>
            <CardDescription>For partnership or investment inquiries, please use the form below.</CardDescription>
          </CardHeader>
          <CardContent>
            <InvestorContactForm />
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
