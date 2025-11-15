import Link from "next/link";
import { SERVICE_LINKS } from "@/lib/services";
import { Sparkles, Bot, Mail, Twitter, Youtube } from "lucide-react";

export function Footer() {
    const quickLinks = [
      { href: "/", label: "Home" },
      { href: "/investor", label: "Investors" },
      { href: "/services/premium", label: "Premium" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy Policy" },
    ];

    const serviceLinks = SERVICE_LINKS.slice(0, 4);
    
    const socialLinks = [
        { href: "mailto:contact@flarebytes.xyz", label: "contact@flarebytes.xyz", icon: Mail },
        { href: "https://discord.gg/your-invite", label: "Join our Discord", icon: Bot },
    ];
  
    return (
      <footer className="border-t border-border/40 py-10 text-sm">
        <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
                <h3 className="font-bold text-lg mb-2">Flarebytes</h3>
                <div className="h-0.5 w-10 bg-primary"></div>
            </Link>
            <p className="text-muted-foreground pr-4">
              Creating innovative solutions with cutting-edge technology to transform your ideas into reality.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-2">Quick Links</h3>
            <div className="h-0.5 w-10 bg-primary mb-4"></div>
            <nav className="flex flex-col space-y-3">
              {quickLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-bold text-lg mb-2">Services</h3>
            <div className="h-0.5 w-10 bg-primary mb-4"></div>
            <nav className="flex flex-col space-y-3">
              {serviceLinks.map((link) => (
                <Link key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="font-bold text-lg mb-2">Contact Us</h3>
            <div className="h-0.5 w-10 bg-primary mb-4"></div>
            <nav className="flex flex-col space-y-3">
                {socialLinks.map(link => (
                    <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors">
                       <link.icon className="h-5 w-5 flex-shrink-0" />
                       <span>{link.label}</span>
                    </a>
                ))}
            </nav>
          </div>

        </div>
         <div className="container mt-10 pt-8 border-t border-border/40 text-center text-xs text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} Flarebytes. A company of Onyx Co-operation. All rights reserved.</p>
          </div>
      </footer>
    );
  }
