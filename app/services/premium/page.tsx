import { PageHeader } from "@/app/components/shared/PageHeader";
import { PREMIUM_MEMBERSHIP } from "@/lib/services";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Star } from "lucide-react";
import { PremiumCheckoutForm } from "./_components/PremiumCheckoutForm";

export default function PremiumPage() {
  return (
    <div className="space-y-16">
      <PageHeader
        title="Flarebytes Premium"
        subtitle="Unlock exclusive benefits, faster service, and discounts with our premium membership."
      />

      <section className="max-w-4xl mx-auto grid md:grid-cols-5 gap-12 items-center">
        <div className="md:col-span-3">
            <Card className="glass-card glowing-border h-full">
                <CardHeader>
                    <CardTitle className="text-2xl">Premium Benefits</CardTitle>
                    <CardDescription>Supercharge your experience with these exclusive perks.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-4 text-lg">
                        {PREMIUM_MEMBERSHIP.features.map(feature => (
                            <li key={feature} className="flex items-center">
                                <Check className="h-6 w-6 text-primary mr-3 flex-shrink-0" />
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
        
        <div className="md:col-span-2">
            <Card className="glass-card text-center">
                 <CardHeader>
                    <div className="mx-auto bg-primary/20 p-4 rounded-full w-fit border border-primary/50 mb-4">
                        <Star className="h-12 w-12 text-primary" />
                    </div>
                    <CardTitle className="text-3xl">Join Premium</CardTitle>
                    <CardDescription className="text-lg">
                        <span className="text-4xl font-bold text-primary">${PREMIUM_MEMBERSHIP.price}</span>
                        <span className="text-muted-foreground">{PREMIUM_MEMBERSHIP.unit}</span>
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <PremiumCheckoutForm />
                </CardContent>
            </Card>
        </div>
      </section>
    </div>
  );
}
