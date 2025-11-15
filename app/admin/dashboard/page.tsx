'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useCollection, useMemoFirebase } from '@/firebase';
import { useFirestore } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useMemo } from 'react';
import { format } from 'date-fns';
import { Loader, MessageSquare, Briefcase, Star, CreditCard } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

function StatCard({ title, value, icon: Icon, isLoading, href }: { title: string, value: number, icon: React.ElementType, isLoading: boolean, href?: string }) {
    const content = (
        <Card className="glass-card transition-all duration-300 hover:border-primary/60">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                {isLoading ? (
                     <div className="h-8 w-1/2 bg-muted-foreground/20 animate-pulse rounded-md" />
                ) : (
                    <div className="text-2xl font-bold">{value}</div>
                )}
            </CardContent>
        </Card>
    );

    if (href) {
        return <Link href={href}>{content}</Link>;
    }

    return content;
}

function SubmissionList({ title, data, isLoading, dateKey, contentKey }: { title: string, data: any[] | null, isLoading: boolean, dateKey: string, contentKey: string }) {
    return (
        <Card className="glass-card col-span-1 md:col-span-2 lg:col-span-1">
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-72">
                    <div className="space-y-4">
                        {isLoading && Array.from({length: 3}).map((_, i) => (
                             <div key={i} className="flex flex-col space-y-2 p-2 rounded-md animate-pulse bg-muted/30">
                                 <div className="h-4 w-3/4 rounded-md bg-muted-foreground/20" />
                                 <div className="h-4 w-1/2 rounded-md bg-muted-foreground/20" />
                             </div>
                        ))}
                        {!isLoading && data?.map((item: any) => (
                            <div key={item.id} className="flex flex-col space-y-1">
                                <p className="text-sm font-medium leading-none">{item.name || item.payerEmail} ({item.email})</p>
                                <p className="text-sm text-muted-foreground truncate">{item[contentKey]}</p>
                                <p className="text-xs text-muted-foreground">
                                    {format(new Date(item[dateKey]), 'PPP')}
                                </p>
                            </div>
                        ))}
                         {!isLoading && data?.length === 0 && (
                            <p className="text-center text-muted-foreground py-8">No submissions yet.</p>
                         )}
                    </div>
                </ScrollArea>
            </CardContent>
        </Card>
    );
}


export default function AdminDashboardPage() {
    const firestore = useFirestore();

    const contactsQuery = useMemoFirebase(() => query(collection(firestore, 'contactSubmissions'), orderBy('submittedAt', 'desc'), limit(10)), [firestore]);
    const investorsQuery = useMemoFirebase(() => query(collection(firestore, 'investorSubmissions'), orderBy('submittedAt', 'desc'), limit(10)), [firestore]);
    const premiumQuery = useMemoFirebase(() => query(collection(firestore, 'premiumPurchases'), orderBy('submittedAt', 'desc')), [firestore]); // Fetch all to get total count

    const { data: contactSubmissions, isLoading: contactsLoading } = useCollection(contactsQuery);
    const { data: investorSubmissions, isLoading: investorsLoading } = useCollection(investorsQuery);
    const { data: premiumPurchases, isLoading: premiumLoading } = useCollection(premiumQuery);

    const totalContacts = contactSubmissions?.length ?? 0;
    const totalInvestors = investorSubmissions?.length ?? 0;
    const totalPremium = premiumPurchases?.length ?? 0;
    
    const latestPremiumPurchases = useMemo(() => premiumPurchases?.slice(0, 10) ?? [], [premiumPurchases]);

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <StatCard title="Contact Messages" value={totalContacts} icon={MessageSquare} isLoading={contactsLoading} />
                <StatCard title="Investor Inquiries" value={totalInvestors} icon={Briefcase} isLoading={investorsLoading} />
                <StatCard title="Premium Sales" value={totalPremium} icon={CreditCard} isLoading={premiumLoading} href="/admin/payments" />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <SubmissionList 
                    title="Latest Contacts"
                    data={contactSubmissions}
                    isLoading={contactsLoading}
                    dateKey="submittedAt"
                    contentKey="message"
                />
                <SubmissionList
                    title="Latest Investor Inquiries"
                    data={investorSubmissions}
                    isLoading={investorsLoading}
                    dateKey="submittedAt"
                    contentKey="message"
                />
                 <SubmissionList
                    title="Latest Premium Sales"
                    data={latestPremiumPurchases}
                    isLoading={premiumLoading}
                    dateKey="submittedAt"
                    contentKey="payerEmail"
                 />
            </div>
        </div>
    )
}
