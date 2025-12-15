'use client'

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarGroup,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Home, Users, Map, Route, BarChart, Sparkles, User, LogOut } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { UserNav } from '@/components/user-nav';
import { useAuth } from '@/lib/auth';

const menuItems = [
    { href: '/admin', label: 'Dashboard', icon: Home },
    { href: '/admin/routes', label: 'Routes', icon: Route },
    { href: '/admin/stops', label: 'Stops', icon: Map },
    { href: '/admin/buses', label: 'Buses', icon: Users },
    { href: '/admin/users', label: 'Users', icon: Users },
    { href: '/admin/optimization', label: 'AI Optimization', icon: Sparkles },
    { href: '/admin/reports', label: 'Reports', icon: BarChart },
];


export default function AdminLayout({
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
            <SidebarSeparator />
             <SidebarGroup>
                 <SidebarMenuItem>
                      <SidebarMenuButton 
                          href="/admin/profile"
                          isActive={pathname === "/admin/profile"}
                          tooltip="Profile"
                      >
                          <User />
                          <span>Profile</span>
                      </SidebarMenuButton>
                  </SidebarMenuItem>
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
      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-card px-6">
            <SidebarTrigger />
            <h1 className="flex-1 text-lg font-semibold tracking-tight font-headline">Admin Dashboard</h1>
            <UserNav />
        </header>
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
            {children}
        </main>
      </div>
    </SidebarProvider>
  )
}
