'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { MAIN_NAV_ITEMS } from '@/lib/constants'
import { cn } from '@/lib/utils'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when pathname changes
  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [pathname])

  const isLandingPage = pathname === '/'

  return (
    <motion.header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled || !isLandingPage
          ? 'bg-background/80 backdrop-blur-md border-b border-border/40'
          : 'bg-transparent'
      )}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href={isLandingPage ? '#' : '/'} className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">FA</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-foreground">Foresight Axis</h1>
              <p className="text-xs text-muted-foreground">Global Education Gateway</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            <NavigationMenu>
              <NavigationMenuList>
                {MAIN_NAV_ITEMS.map((item) => (
                  <NavigationMenuItem key={item.href}>
                    {item.items ? (
                      <>
                        <NavigationMenuTrigger className="text-foreground hover:text-teal-600 transition-colors">
                          {item.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                            {item.items.map((subItem) => (
                              <li key={subItem.href}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    href={subItem.href}
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                  >
                                    <div className="text-sm font-medium leading-none">
                                      {subItem.title}
                                    </div>
                                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                                      {subItem.description}
                                    </p>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link
                        href={item.href}
                        className={cn(
                          'px-3 py-2 text-sm font-medium transition-colors hover:text-teal-600 rounded-md',
                          pathname === item.href
                            ? 'text-teal-600 bg-teal-50 dark:bg-teal-950/30'
                            : 'text-foreground'
                        )}
                      >
                        {item.title}
                      </Link>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              asChild
              className="bg-teal-600 hover:bg-teal-700 text-white"
            >
              <Link href="/contact">Get Started</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-6">
                {/* Mobile Logo */}
                <Link
                  href={isLandingPage ? '#' : '/'}
                  className="flex items-center space-x-2 pb-4 border-b"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">FA</span>
                  </div>
                  <div>
                    <h1 className="text-lg font-bold">Foresight Axis</h1>
                    <p className="text-xs text-muted-foreground">Global Education Gateway</p>
                  </div>
                </Link>

                {/* Mobile Navigation Items */}
                <div className="space-y-2">
                  {MAIN_NAV_ITEMS.map((item) => (
                    <MobileNavItem
                      key={item.href}
                      item={item}
                      pathname={pathname}
                      onItemClick={() => setIsMobileMenuOpen(false)}
                    />
                  ))}
                </div>

                {/* Mobile CTA */}
                <div className="pt-4 border-t">
                  <Button
                    asChild
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Link href="/contact">Get Started</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </motion.header>
  )
}

// Mobile Navigation Item Component
interface MobileNavItemProps {
  item: typeof MAIN_NAV_ITEMS[0]
  pathname: string
  onItemClick: () => void
}

const MobileNavItem = ({ item, pathname, onItemClick }: MobileNavItemProps) => {
  const [isOpen, setIsOpen] = useState(false)

  if (item.items) {
    return (
      <div className="space-y-2">
        <Button
          variant="ghost"
          className="w-full justify-between p-2 h-auto"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="text-sm font-medium">{item.title}</span>
          <ChevronDown
            className={cn(
              'h-4 w-4 transition-transform',
              isOpen && 'rotate-180'
            )}
          />
        </Button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="ml-4 space-y-1 overflow-hidden"
            >
              {item.items.map((subItem) => (
                <Link
                  key={subItem.href}
                  href={subItem.href}
                  className="block p-2 text-sm text-muted-foreground hover:text-foreground rounded-md hover:bg-accent"
                  onClick={onItemClick}
                >
                  {subItem.title}
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <Link
      href={item.href}
      className={cn(
        'block p-2 text-sm font-medium rounded-md transition-colors',
        pathname === item.href
          ? 'text-teal-600 bg-teal-50 dark:bg-teal-950/30'
          : 'text-foreground hover:text-teal-600 hover:bg-accent'
      )}
      onClick={onItemClick}
    >
      {item.title}
    </Link>
  )
}

export default Navbar