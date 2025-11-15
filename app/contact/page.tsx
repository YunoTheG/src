import { Suspense } from 'react';
import { PageHeader } from "@/app/components/shared/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "./_components/ContactForm";

function ContactPageContent() {
    return (
        <div className="space-y-16">
          <PageHeader
            title="Contact Us"
            subtitle="Have a question, a project idea, or need support? Drop us a line and we'll get back to you as soon as possible."
          />
    
          <section className="max-w-2xl mx-auto">
            <Card className="glass-card glowing-border">
              <CardHeader>
                <CardTitle className="text-2xl">Send us a Message</CardTitle>
                <CardDescription>Fill out the form below and our team will respond within 24 hours.</CardDescription>
              </CardHeader>
              <CardContent>
                <ContactForm />
              </CardContent>
            </Card>
          </section>
        </div>
      );
}

export default function ContactPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <ContactPageContent />
        </Suspense>
    )
}
