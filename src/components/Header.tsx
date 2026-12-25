import { Menu } from "lucide-react";
import { useRef } from "react";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { navItems, profile } from "@/data";

const Header = () => {
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header className="sticky top-0 z-40 border-b border-border/40 bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="hand rounded-sm text-xl">
          {profile.name}
        </a>
        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex">
              {navItems.map(({ name, href }) => (
                <li key={href}>
                  <Button asChild variant="ghost">
                    <a href={href}>{name}</a>
                  </Button>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger asChild>
              <Button
                ref={menuButton}
                variant="ghost"
                size="icon-lg"
                className="md:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="w-48"
              onCloseAutoFocus={(event) => {
                // Default focus return scrolls, which undoes the jump to a section.
                event.preventDefault();
                menuButton.current?.focus({ preventScroll: true });
              }}
            >
              {navItems.map(({ name, href }) => (
                <DropdownMenuItem
                  key={href}
                  asChild
                  className="hand min-h-11 text-lg"
                >
                  <a href={href}>{name}</a>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
};

export default Header;
