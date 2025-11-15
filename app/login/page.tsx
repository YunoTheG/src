
import { AuthForm } from '../_components/AuthForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function LoginPage() {
    return (
        <div className="flex items-center justify-center min-h-[70vh]">
            <Card className="w-full max-w-md glass-card glowing-border">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Admin Login</CardTitle>
                    <CardDescription>Enter your credentials to access the admin panel.</CardDescription>
                </CardHeader>
                <CardContent>
                    <AuthForm type="login" />
                </CardContent>
            </Card>
        </div>
    )
}
