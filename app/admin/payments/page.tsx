'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

interface PremiumPurchase {
  id: string;
  orderId: string;
  payerEmail: string;
  amount: string;
  currency: string;
  status: string;
  submittedAt: string;
}

export default function AdminPaymentsPage() {
  const firestore = useFirestore();

  const paymentsQuery = useMemoFirebase(
    () => query(collection(firestore, 'premiumPurchases'), orderBy('submittedAt', 'desc')),
    [firestore]
  );
  const { data: payments, isLoading } = useCollection<PremiumPurchase>(paymentsQuery);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Payment History</h1>
      <Card className="glass-card">
        <CardHeader>
          <CardTitle>Premium Membership Purchases</CardTitle>
          <CardDescription>A complete log of all successful premium membership payments.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Payer Email</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 10 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-40" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                  </TableRow>
                ))
              ) : payments && payments.length > 0 ? (
                payments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell className="font-medium">{payment.payerEmail}</TableCell>
                    <TableCell className="font-mono text-xs">{payment.orderId}</TableCell>
                    <TableCell>{payment.amount} {payment.currency}</TableCell>
                    <TableCell>
                      <Badge variant={payment.status === 'COMPLETED' ? 'default' : 'secondary'}>
                        {payment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {format(new Date(payment.submittedAt), 'PPp')}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No payments found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
