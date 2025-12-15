import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Bus,
  Map,
  Users,
  Route,
  Sparkles,
  ShieldAlert,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-bus-interior');

const features = [
  {
    icon: <Map className="h-8 w-8 text-primary" />,
    title: 'Real-Time Bus Tracking',
    description:
      'Monitor your entire fleet on a live map, ensuring punctuality and operational awareness.',
  },
  {
    icon: <Route className="h-8 w-8 text-primary" />,
    title: 'Dynamic Route Management',
    description:
      'Easily create, update, and manage bus routes and stops with an intuitive interface.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Optimization',
    description:
      'Leverage AI to get route suggestions based on traffic and passenger demand, reducing delays.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Seat Availability',
    description:
      'Provide passengers with real-time seat occupancy data for a more comfortable journey.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Multi-Role User System',
    description:
      'Secure authentication for passengers, admins, and drivers with tailored dashboards.',
  },
  {
    icon: <ShieldAlert className="h-8 w-8 text-primary" />,
    title: 'Emergency Alerts',
    description: 'Instantly broadcast critical alerts to drivers and passengers to ensure safety.',
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-center">
              <div className="space-y-6">
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                  Welcome to <span className="text-primary">FleetWise AI</span>
                </h1>
                <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
                  The intelligent transit management system designed to optimize your bus fleet, enhance passenger experience, and drive efficiency.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Button asChild size="lg" className="font-semibold">
                    <Link href="/dashboard">
                      Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="font-semibold">
                    <Link href="/login">
                      Admin & Driver Login
                    </Link>
                  </Button>
                </div>
              </div>
              <div className="relative h-64 w-full overflow-hidden rounded-xl shadow-2xl md:h-96">
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    data-ai-hint={heroImage.imageHint}
                    fill
                    className="object-cover"
                    priority
                  />
                )}
                 <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="w-full bg-secondary py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Core Features
              </h2>
              <p className="mt-4 text-muted-foreground md:text-xl">
                A complete suite of tools to manage and modernize your transit operations.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <Card key={index} className="flex flex-col">
                  <CardHeader className="flex flex-row items-center gap-4">
                    {feature.icon}
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <div className="rounded-xl bg-primary p-8 text-primary-foreground md:p-12">
              <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
                <div className="max-w-xl">
                  <h2 className="font-headline text-3xl font-bold sm:text-4xl">Ready to transform your fleet?</h2>
                  <p className="mt-2 text-primary-foreground/80">
                    Sign up today to explore the dashboard and see how FleetWise AI can benefit your organization.
                  </p>
                </div>
                <Button asChild size="lg" variant="secondary" className="font-bold">
                  <Link href="/signup">
                    Get Started Now <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
