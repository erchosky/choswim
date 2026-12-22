import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router';
import { useEffect, useRef } from 'react';
import { Bot, Crown, Dumbbell, History, Home, Library, LogOut, MapPin, Medal, Menu, Plus, Shield, Trophy, User, Users } from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useAuthStore } from '../../store/authStore';
import { logout } from '../../services/authService';
import { getRankForXP } from '../../domain/ranks/ranks';
import { InstallPromptButton } from './InstallPromptButton';
import { ThemeToggle } from './ThemeToggle';
import { cn } from '../ui/utils';
import { logErrorOnce } from '../../shared/utils/async';

const nav = [
  { to: '/dashboard', label: 'Panel', icon: Home },
  { to: '/sessions', label: 'Entrenos', icon: History },
  { to: '/sessions/new', label: 'Nuevo', icon: Plus },
  { to: '/challenges', label: 'Retos', icon: Trophy },
  { to: '/achievements', label: 'Logros', icon: Medal },
  { to: '/leaderboard', label: 'Ranking', icon: Users },
  { to: '/workouts', label: 'Biblioteca', icon: Library },
  { to: '/plans', label: 'Planes', icon: Dumbbell },
  { to: '/distance-routes', label: 'Rutas', icon: MapPin },
  { to: '/ai-coach', label: 'IA', icon: Bot },
  { to: '/ranked', label: 'Rangos', icon: Crown },
  { to: '/profile', label: 'Perfil', icon: User }
];

/** En el móvil, cuatro accesos directos; el resto vive en «Más». */
const mobileShortcuts = 4;

export function AppShell() {
  const navigate = useNavigate();
  const { profile } = useAuthStore();
  const rank = getRankForXP(profile?.xp ?? 0);
  const desktopNav = profile?.role === 'admin' ? [...nav, { to: '/admin', label: 'Admin', icon: Shield }] : nav;

  const moreNav = desktopNav.slice(mobileShortcuts);
  const moreRef = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  const inMore = moreNav.some((item) => pathname.startsWith(item.to));

  useEffect(() => { moreRef.current?.close(); }, [pathname]);

  async function handleLogout() {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      logErrorOnce('[appShell] logout failed', error);
    }
  }

  return (
    <div className="min-h-screen pb-24 text-app-text lg:pb-0">
      <aside className="fixed inset-y-0 left-0 hidden w-72 flex-col overflow-y-auto border-r border-app-line bg-app-bg p-5 lg:flex">
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-app-accent text-xl font-black text-app-bg">CS</div>
          <div>
            <p className="text-lg font-black text-app-text">ChooseSwim</p>
            <p className="text-xs text-app-muted">Natación ranked privada</p>
          </div>
        </Link>
        <div className="mt-6 rounded-lg border border-app-line bg-app-panel p-3">
          <p className="text-sm font-semibold text-app-text">{profile?.displayName}</p>
          <div className="mt-2 flex items-center gap-2">
            <Badge>{rank.name}</Badge>
            <span className="text-xs text-app-muted">{profile?.xp ?? 0} XP</span>
          </div>
        </div>
        <nav className="mt-6 space-y-1" aria-label="Secciones">
          {desktopNav.map((item) => <NavItem key={item.to} {...item} />)}
        </nav>
        <div className="mt-auto space-y-2 pt-6">
          <ThemeToggle />
          <InstallPromptButton />
          <Button variant="ghost" className="w-full justify-start" icon={<LogOut size={18} />} onClick={handleLogout}>Salir</Button>
        </div>
      </aside>

      <main className="lg:pl-72">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>

      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-app-line bg-app-bg px-2 py-2 lg:hidden">
        <div className="grid grid-cols-5 gap-1">
          {nav.slice(0, mobileShortcuts).map((item) => <BottomItem key={item.to} {...item} />)}
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => moreRef.current?.showModal()}
            className={cn(bottomItemClass, inMore && 'bg-app-accent text-app-bg')}
          >
            <Menu size={19} />
            <span className="mt-1">Más</span>
          </button>
        </div>
      </nav>

      <dialog
        ref={moreRef}
        aria-label="Más secciones"
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
        className="safe-bottom mx-auto mt-auto mb-0 w-full max-w-lg rounded-t-2xl border border-app-line bg-app-panel p-0 text-app-text backdrop:bg-black/60 lg:hidden"
      >
        <div className="p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="font-bold">{profile?.displayName}</p>
            <span className="text-sm text-app-muted">{rank.name} · {profile?.xp ?? 0} XP</span>
          </div>
          <nav className="grid grid-cols-2 gap-1" aria-label="Más secciones">
            {moreNav.map((item) => <NavItem key={item.to} {...item} />)}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-app-line pt-4">
            <ThemeToggle />
            <Button variant="ghost" className="justify-start" icon={<LogOut size={18} />} onClick={handleLogout}>Salir</Button>
          </div>
        </div>
      </dialog>
    </div>
  );
}

function NavItem({ to, label, icon: Icon }: { to: string; label: string; icon: React.ElementType }) {
  return (
    <NavLink
      to={to}
      end={to === '/sessions'}
      className={({ isActive }) => cn('flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-app-muted transition hover:bg-app-surface/70', isActive && 'bg-app-accent text-app-bg hover:bg-app-accent')}
    >
      <Icon size={18} />
      {label}
    </NavLink>
  );
}

const bottomItemClass = 'flex min-h-[58px] flex-col items-center justify-center rounded-lg text-xs font-semibold text-app-muted';

function BottomItem({ to, label, icon: Icon }: { to: string; label: string; icon: React.ElementType }) {
  return (
    <NavLink
      to={to}
      end={to === '/sessions'}
      className={({ isActive }) => cn(bottomItemClass, isActive && 'bg-app-accent text-app-bg')}
    >
      <Icon size={19} />
      <span className="mt-1">{label}</span>
    </NavLink>
  );
}
