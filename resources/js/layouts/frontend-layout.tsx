import { Link, usePage } from '@inertiajs/react';
import { login, register } from '@/routes';
import { ChevronsUpDown } from 'lucide-react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from '@/components/ui/dropdown-menu';
import { UserMenuContent } from '@/components/user-menu-content';
import { UserInfo } from '@/components/user-info';
import { ReactNode } from 'react';

export default function FrontendLayout({ children }: { children: ReactNode }) {
    const { auth } = usePage().props as any;

    return (
        <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-accent/30">
            {/* Glowing background effect */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/10 blur-[120px]" />
                <div className="absolute top-[20%] right-[-10%] w-[30%] h-[50%] rounded-full bg-success/5 blur-[100px]" />
            </div>

            {/* Premium Navigation */}
            <header className="sticky top-0 inset-x-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-foreground text-background flex items-center justify-center font-bold text-lg">
                            S
                        </div>
                        <span className="font-semibold text-lg tracking-tight">Silent Help UC</span>
                    </Link>
                    <nav className="hidden md:flex items-center gap-8 mr-6">
                        <Link href="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Home</Link>
                        <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">About</Link>
                        <Link href="/how-it-works" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">How It Works</Link>
                        <Link href="/categories" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Categories</Link>
                    </nav>
                    <div className="flex items-center gap-4">
                        {auth.user ? (
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <button className="flex items-center gap-2 hover:bg-muted/50 p-1.5 pr-3 rounded-full border border-transparent hover:border-border transition-all">
                                        <UserInfo user={auth.user} />
                                        <ChevronsUpDown className="w-4 h-4 text-muted-foreground" />
                                    </button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-56 rounded-xl mt-2 border-border/50">
                                    <UserMenuContent user={auth.user} />
                                </DropdownMenuContent>
                            </DropdownMenu>
                        ) : (
                            <>
                                <Link href={login()} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                                    Log in
                                </Link>
                                <Link href={register()} className="text-sm font-medium bg-foreground text-background px-4 py-2 rounded-full hover:bg-foreground/90 transition-all hover:scale-105 active:scale-95 shadow-sm">
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-1">
                {children}
            </main>

            <footer className="py-12 border-t border-border/40 bg-background mt-auto">
                <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-muted-foreground">
                        <div className="w-6 h-6 rounded bg-muted flex items-center justify-center font-bold text-xs">S</div>
                        <span className="text-sm font-medium">Silent Help UC</span>
                    </div>
                    <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} Empowering Universitas Ciputra Students.</p>
                </div>
            </footer>
        </div>
    );
}
