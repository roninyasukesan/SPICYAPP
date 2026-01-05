"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Badge } from "@/components/ui/badge"
import { LoginDialog } from "@/components/auth/login-dialog"
import {
  Heart,
  Menu,
  User,
  X,
  MessageCircle,
  Crown,
  Sparkles,
  Coins,
  Flame,
  Users,
  Settings,
  LogOut,
  UserCircle,
  Wallet,
} from "lucide-react"
import { useEffect } from "react"
import { useAuth } from "@/contexts/auth-context"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showLoginDialog, setShowLoginDialog] = useState(false)
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()

  const handleLogout = async () => {
    await logout()
    router.push("/")
  }

  const handleProfileClick = () => {
    const role = (user as any)?.userType ?? (user as any)?.user_type
    if (role === "admin" || role === "model" || role === "client") {
      router.push(`/dashboard/${role}`)
    } else {
      router.push("/dashboard")
    }
  }

  return (
    <>
      <header className="sticky top-0 z-50 bg-dark-950/95 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-primary-500" />
              <span className="font-bold text-2xl gradient-text">SpicyModels</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link href="/luxury-escorts" className="text-gray-300 hover:text-white transition-colors">
                <Crown className="h-4 w-4 mr-1 inline" />
                Acompanhantes Luxo
              </Link>
              <Link href="/content-creators" className="text-gray-300 hover:text-white transition-colors">
                <Sparkles className="h-4 w-4 mr-1 inline" />
                SpicyFans
              </Link>
              <Link href="/spicytube" className="text-gray-300 hover:text-white transition-colors">
                SpicyTube
              </Link>
              <Link href="/spicy-coins" className="text-gold-400 hover:text-gold-300 transition-colors font-semibold">
                <div className="flex items-center">
                  <Coins className="h-4 w-4 mr-1" />
                  <Flame className="h-3 w-3 -ml-1" />
                  SpicyCoins
                </div>
              </Link>
              <Link href="/social" className="text-gray-300 hover:text-white transition-colors">
                <MessageCircle className="h-4 w-4 mr-1 inline" />
                Social
              </Link>
              <Link
                href="/indique-ganhe"
                className="text-green-400 hover:text-green-300 transition-colors font-semibold"
              >
                <Users className="h-4 w-4 mr-1 inline" />
                Indique & Ganhe
              </Link>
              <Link href="/vip" className="text-gold-500 hover:text-gold-400 transition-colors font-semibold">
                Seja VIP
              </Link>
            </nav>

            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              {user ? (
                <div className="flex items-center space-x-3">
                  <Link href="/spicy-coins" className="flex items-center space-x-1 text-gold-400 hover:text-gold-300">
                    <Coins className="h-4 w-4" />
                    <span className="text-sm font-medium">1,000 SC</span>
                  </Link>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="flex items-center space-x-2 hover:bg-dark-800">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src="/placeholder.svg" />
                          <AvatarFallback className="bg-primary-600 text-white">
                            {user.email?.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col items-start">
                          <span className="text-gray-300 text-sm">{(user as any)?.email}</span>
                          <Badge variant="outline" className="text-xs border-primary-500 text-primary-400">
                            {((user as any)?.userType ?? (user as any)?.user_type) || "Cliente"}
                          </Badge>
                        </div>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56 bg-dark-800 border-gray-700" align="end">
                      <DropdownMenuItem
                        onClick={handleProfileClick}
                        className="text-gray-300 hover:text-white hover:bg-dark-700"
                      >
                        <UserCircle className="h-4 w-4 mr-2" />
                        Dashboard
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => router.push("/spicy-coins")}
                        className="text-gray-300 hover:text-white hover:bg-dark-700"
                      >
                        <Wallet className="h-4 w-4 mr-2" />
                        Carteira SpicyCoins
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => router.push("/social/messages")}
                        className="text-gray-300 hover:text-white hover:bg-dark-700"
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Mensagens
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={() => router.push("/settings")}
                        className="text-gray-300 hover:text-white hover:bg-dark-700"
                      >
                        <Settings className="h-4 w-4 mr-2" />
                        Configurações
                      </DropdownMenuItem>
                      <DropdownMenuSeparator className="bg-gray-700" />
                      <DropdownMenuItem
                        onClick={handleLogout}
                        className="text-red-400 hover:text-red-300 hover:bg-dark-700"
                      >
                        <LogOut className="h-4 w-4 mr-2" />
                        Sair
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              ) : (
                <>
                  <Button variant="ghost" size="sm" onClick={() => setShowLoginDialog(true)} disabled={isLoading}>
                    <User className="h-4 w-4 mr-2" />
                    Entrar
                  </Button>
                  <Button
                    className="bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800"
                    onClick={() => router.push("/auth/sign-up")}
                  >
                    Anunciar Grátis
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-dark-900 border-l border-gray-800 w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="text-left text-2xl font-bold gradient-text mb-4">SpicyModels</SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col space-y-4 mt-4">
                  <Link 
                    href="/luxury-escorts" 
                    className="text-gray-300 hover:text-white transition-colors flex items-center py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Crown className="h-5 w-5 mr-3 text-pink-500" />
                    Acompanhantes Luxo
                  </Link>
                  <Link 
                    href="/content-creators" 
                    className="text-gray-300 hover:text-white transition-colors flex items-center py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Sparkles className="h-5 w-5 mr-3 text-purple-500" />
                    SpicyFans
                  </Link>
                  <Link 
                    href="/spicytube" 
                    className="text-gray-300 hover:text-white transition-colors flex items-center py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <div className="w-5 h-5 mr-3 flex items-center justify-center">
                      <div className="w-0 h-0 border-t-[5px] border-t-transparent border-l-[8px] border-l-red-500 border-b-[5px] border-b-transparent ml-0.5"></div>
                    </div>
                    SpicyTube
                  </Link>
                  <Link 
                    href="/spicy-coins" 
                    className="text-gold-400 hover:text-gold-300 transition-colors font-semibold flex items-center py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Coins className="h-5 w-5 mr-3" />
                    SpicyCoins
                  </Link>
                  <Link 
                    href="/social" 
                    className="text-gray-300 hover:text-white transition-colors flex items-center py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <MessageCircle className="h-5 w-5 mr-3 text-blue-400" />
                    Social
                  </Link>
                  <Link
                    href="/indique-ganhe"
                    className="text-green-400 hover:text-green-300 transition-colors font-semibold flex items-center py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Users className="h-5 w-5 mr-3" />
                    Indique & Ganhe
                  </Link>
                  <Link 
                    href="/vip" 
                    className="text-gold-500 hover:text-gold-400 transition-colors font-semibold flex items-center py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Crown className="h-5 w-5 mr-3" />
                    Seja VIP
                  </Link>

                  <div className="flex flex-col space-y-3 pt-6 border-t border-gray-800 mt-4">
                    {user ? (
                      <>
                        <div className="flex items-center space-x-3 text-gray-300 mb-2 p-2 bg-dark-800 rounded-lg">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src="/placeholder.svg" />
                            <AvatarFallback className="bg-primary-600 text-white text-xs">
                              {user.email?.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm truncate">{user.email}</span>
                        </div>
                        <Button variant="ghost" className="justify-start px-2" onClick={() => { handleProfileClick(); setIsMenuOpen(false); }}>
                          <UserCircle className="h-5 w-5 mr-3" />
                          Dashboard
                        </Button>
                        <Button variant="ghost" className="justify-start px-2" onClick={() => { router.push("/spicy-coins"); setIsMenuOpen(false); }}>
                          <Wallet className="h-5 w-5 mr-3" />
                          Carteira
                        </Button>
                        <Button variant="ghost" className="justify-start px-2 text-red-400 hover:text-red-300" onClick={() => { handleLogout(); setIsMenuOpen(false); }}>
                          <LogOut className="h-5 w-5 mr-3" />
                          Sair
                        </Button>
                      </>
                    ) : (
                      <>
                        <Button 
                          variant="ghost" 
                          onClick={() => { setShowLoginDialog(true); setIsMenuOpen(false); }} 
                          disabled={isLoading}
                          className="w-full justify-start"
                        >
                          <User className="h-5 w-5 mr-3" />
                          Entrar
                        </Button>
                        <Button
                          className="bg-gradient-to-r from-primary-600 to-primary-700 w-full"
                          onClick={() => { router.push("/auth/sign-up"); setIsMenuOpen(false); }}
                        >
                          Anunciar Grátis
                        </Button>
                      </>
                    )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
            {/* Close flex container */}
          </div>
        </div>
      </header>

      {/* Login Dialog */}
      <LoginDialog open={showLoginDialog} onOpenChange={setShowLoginDialog} />
    </>
  )
}
