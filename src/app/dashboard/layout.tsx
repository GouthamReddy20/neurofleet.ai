'use client'

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarGroup
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Home, Route, ShieldAlert, Bus, Search, Bell } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { UserNav } from '@/components/user-nav';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const menuItems = [
    { href: '/dashboard', label: 'Live Map', icon: Home },
    { href: '/dashboard/routes', label: 'My Routes', icon: Route },
    { href: '/dashboard/buses', label: 'Buses', icon: Bus },
    { href: '/dashboard/alerts', label: 'Alerts', icon: ShieldAlert },
];


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarGroup>
            {menuItems.map(item => (
                <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton 
                        href={item.href}
                        isActive={pathname === item.href}
                        tooltip={item.label}
                    >
                        <item.icon />
                        <span>{item.label}</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
            </SidebarGroup>
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-card px-6">
            <SidebarTrigger />
            <div className="flex-1">
                <h1 className="text-lg font-semibold tracking-tight font-headline">Passenger Dashboard</h1>
            </div>
             <div className="flex items-center gap-4">
                <div className="relative">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search routes or stops..."
                    className="w-full rounded-lg bg-secondary pl-8 md:w-[200px] lg:w-[320px]"
                  />
                </div>
                <Button variant="outline" size="icon" className="h-8 w-8">
                  <Bell className="h-4 w-4" />
                  <span className="sr-only">Toggle notifications</span>
                </Button>
                <UserNav />
            </div>
        </header>
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
