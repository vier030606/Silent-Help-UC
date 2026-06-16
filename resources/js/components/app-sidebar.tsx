import { Link } from '@inertiajs/react';
import { BookOpen, LayoutDashboard, Users, PlusCircle, ClipboardList, HeartHandshake, Info, Home } from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutDashboard,
    },
    {
        title: 'Community Requests',
        href: '/requests',
        icon: Users,
    },
    {
        title: 'Request Help',
        href: '/requests/create',
        icon: PlusCircle,
    },
    {
        title: 'My Requests',
        href: '/my-requests',
        icon: ClipboardList,
    },
    {
        title: 'My Support Offers',
        href: '/my-offers',
        icon: HeartHandshake,
    },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Back to Home',
        href: '/',
        icon: Home,
    },
    {
        title: 'About Silent Help',
        href: '#',
        icon: Info,
    },
];

export function AppSidebar() {
    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href="/" prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
