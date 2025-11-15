'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '../ui/button';
import { Menu, ChevronDown, LogOut, LayoutDashboard, UserCircle } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { NAV_LINKS, SERVICE_LINKS } from '@/lib/services';
import { useAuth, useUser } from '@/firebase';
import { signOut } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { useAdminRole } from '@/hooks/useAdminRole';
import { Logo } from './Logo';


export function Header() {
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const { toast } = useToast();
  const isAdmin = useAdminRole();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast({
        title: "Logged Out",
        description: "You have been successfully logged out.",
      });
    } catch (error) {
      console.error("Logout Error:", error);
      toast({
        variant: "destructive",
        title: "Logout Failed",
        description: "There was a problem logging you out. Please try again.",
      });
    }
  };


  const NavLinks = () => (
    <nav className="hidden md:flex items-center gap-2 text-sm font-medium">
      {NAV_LINKS.map((link) => {
        if (link.label === 'Services') {
          return (
            <DropdownMenu key={link.href}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className={cn(
                  'text-muted-foreground transition-colors hover:text-foreground',
                  (pathname.startsWith('/services') && !pathname.includes('premium')) && 'text-foreground'
                )}>
                  Services <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {SERVICE_LINKS.map(serviceLink => (
                  <DropdownMenuItem key={serviceLink.href} asChild>
                    <Link href={serviceLink.href}>{serviceLink.label}</Link>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )
        }
        return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-muted-foreground transition-colors hover:text-foreground px-3 py-2 rounded-md',
                pathname === link.href && 'text-foreground bg-secondary'
              )}
            >
              {link.label}
            </Link>
        )
      })}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Logo className="h-7 w-7" />
          <span>Flarebytes</span>
        </Link>
        <div className="flex-1 flex justify-center">
            <NavLinks />
        </div>
        <div className="flex items-center gap-4">
            {!isUserLoading && (
                user ? (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-full">
                                <UserCircle className="h-6 w-6" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem disabled>
                                {user.email}
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {isAdmin && (
                                <DropdownMenuItem asChild>
                                    <Link href="/admin/dashboard"><LayoutDashboard className="mr-2"/> Admin Dashboard</Link>
                                </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={handleLogout}>
                                <LogOut className="mr-2" /> Log Out
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                ) : (
                    <Button asChild variant="outline">
                        <Link href="/login">Login</Link>
                    </Button>
                )
            )}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="bg-background">
                <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-8">
                    <Logo className="h-7 w-7" />
                    <span>Flarebytes</span>
                </Link>
              <nav className="grid gap-6 text-lg font-medium">
                {[...NAV_LINKS.filter(l => l.label !== 'Services'), ...SERVICE_LINKS].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'text-muted-foreground transition-colors hover:text-foreground',
                      pathname === link.href && 'text-foreground'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
