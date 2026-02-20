import logoIcon from "@/assets/Logo.svg"
import { Link, useLocation } from "react-router-dom"
import { useAuthStore } from "../stores/auth"
import { Avatar, AvatarFallback } from "./ui/avatar"
import { Button } from "./ui/button"

function getInitials(fullName: string | undefined): string {
  if (!fullName) return ""
  const parts = fullName.trim().split(" ")
  const first = parts[0]?.charAt(0) ?? ""
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : ""
  return `${first}${last}`.toUpperCase()
}

const NAV_ITEMS = [
  { path: "/", label: "Dashboard" },
  { path: "/transacoes", label: "Transações" },
  { path: "/categorias", label: "Categorias" },
] as const

export function Header() {
  const { user, isAuthenticated } = useAuthStore()
  const { pathname } = useLocation()
  const initials = getInitials(user?.name)

  if (!isAuthenticated) return <div className="w-full px-16 pt-6 bg-white h-17 mb-12" />

  return (
    <div className="w-full px-16 pt-6 bg-white h-17 mb-12">
      <div className="flex justify-between w-full">
        <div className="min-w-48">
          <img src={logoIcon} alt="Logo" />
        </div>
        <nav className="flex items-center gap-4">
          {NAV_ITEMS.map(({ path, label }) => (
            <Link key={path} to={path}>
              <Button
                size="sm"
                className={`gap-2 font-semibold ${pathname === path ? "text-brand-base" : ""}`}
                variant="link"
              >
                {label}
              </Button>
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link to="/perfil">
            <Avatar>
              <AvatarFallback className="bg-gray-300 text-gray-800">
                {initials}
              </AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </div>
  )
}