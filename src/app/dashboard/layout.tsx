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
  SidebarGroup,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Home, Route, ShieldAlert, Bus, User, CreditCard, LogOut, Ticket } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { UserNav } from '@/components/user-nav';
import { useAuth } from '@/lib/auth';

const topMenuItems = [
    { href: '/dashboard', label: 'Live Map', icon: Home },
    { href: '/dashboard/routes', label: 'My Routes', icon: Route },
    { href: '/dashboard/buses', label: 'Buses', icon: Bus },
    { href: '/dashboard/book-ticket', label: 'Book Ticket', icon: Ticket },
    { href: '/dashboard/alerts', label: 'Alerts', icon: ShieldAlert },
];

const bottomMenuItems = [
    { href: '/dashboard/profile', label: 'Profile', icon: User },
    { href: '/dashboard/billing', label: 'Billing', icon: CreditCard },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname();
  const { logout } = useAuth();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarGroup>
              {topMenuItems.map(item => (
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
            <SidebarSeparator />
            <SidebarGroup>
                {bottomMenuItems.map(item => (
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
                 <SidebarMenuItem>
                      <SidebarMenuButton 
                          onClick={logout}
                          tooltip="Log out"
                      >
                          <LogOut />
                          <span>Log out</span>
                      </SidebarMenuButton>
                  </SidebarMenuItem>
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
                <UserNav />
            </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
