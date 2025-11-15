
import { AuthForm } from '../_components/AuthForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function RegisterPage() {
    return (
        <div className="flex items-center justify-center min-h-[70vh]">
            <Card className="w-full max-w-md glass-card glowing-border">
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl">Create an Account</CardTitle>
                    <CardDescription>Register with a @flarebytes.xyz email to get admin access.</CardDescription>
                </CardHeader>
                <CardContent>
                    <AuthForm type="register" />
                </CardContent>
            </Card>
        </div>
    )
}
