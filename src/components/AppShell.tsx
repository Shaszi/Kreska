import { buttonStyles } from './buttonStyles'
import { useCallback, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../features/auth/authContext'
import { BrandMark } from './BrandMark'
import { LogOutIcon } from './icons'
import { RoleBadge, StreakChip, UserAvatar } from './shell/HeaderBadges'
import { userLabel } from './shell/userLabel'
import { NavDrawer } from './shell/NavDrawer'
import { navItemsFor } from './shell/navItems'
import { SettingsProvider } from '../features/settings/SettingsProvider'

const DRAWER_ID = 'app-nav-drawer'

export function AppShell() {
  const { user, signOut, roles, hasRole } = useAuth()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])
  const items = navItemsFor(hasRole)
  const name = userLabel(user)

  return (
    <div className="flex min-h-screen flex-col text-ink">
      <header className="border-b-2 border-line bg-surface">
      <div className="mx-auto flex min-h-16 rounded-xl w-full max-w-[1520px] items-stretch justify-between gap-6 px-4 md:px-6">
        <BrandMark className="self-center" />

        <nav className="hidden gap-1 xl:flex" aria-label="Nawigacja główna">
          {items.map(({ to, label, icon: ItemIcon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                [
                  'flex min-h-10 items-center gap-2 self-center rounded-xl px-3 text-[15px] font-bold whitespace-nowrap transition-colors',
                  isActive ? 'bg-primary-soft text-ink' : 'text-ink-faint hover:bg-surface-dim hover:text-ink',
                ].join(' ')
              }
            >
              <ItemIcon className="h-[18px] w-[18px]" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <StreakChip />
          <span className="hidden xl:contents">
            <RoleBadge roles={roles} />
            <UserAvatar name={name} />
            <button
              type="button"
              onClick={signOut}
              className="flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-bold text-ink-faint transition-colors hover:bg-surface-dim hover:text-ink"
            >
              <LogOutIcon className="h-4 w-4" />
              Wyloguj
            </button>
          </span>
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-expanded={isMenuOpen}
            aria-controls={DRAWER_ID}
            className={`${buttonStyles.secondary} flex min-h-10 items-center gap-2 px-3 text-sm xl:hidden`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            Menu
          </button>
        </div>
      </div>
      </header>

      <main className="flex min-h-0 flex-1 px-4 pt-6 pb-10 md:px-6">
        <div className="mx-auto flex min-h-0 w-full max-w-[1520px] flex-1">
          <SettingsProvider>
            <Outlet />
          </SettingsProvider>
        </div>
      </main>

      <NavDrawer
        id={DRAWER_ID}
        isOpen={isMenuOpen}
        onClose={closeMenu}
        items={items}
        name={name}
        email={user?.email ?? ''}
        roles={roles}
        onSignOut={signOut}
      />
    </div>
  )
}
