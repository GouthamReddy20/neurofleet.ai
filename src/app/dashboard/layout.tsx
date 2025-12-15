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
import { Home, Route, ShieldAlert, Bus } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { UserNav } from '@/components/user-nav';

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
            <h1 className="flex-1 text-lg font-semibold tracking-tight font-headline">Passenger Dashboard</h1>
            <UserNav />
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  )
}
