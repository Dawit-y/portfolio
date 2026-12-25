import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

// index.html applies the saved or system theme before first paint.
const toggleTheme = () => {
  const dark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    // Storage can be blocked; the theme still changes for this visit.
  }
};

const ThemeToggle = () => (
  <Button
    variant="ghost"
    size="icon-lg"
    onClick={toggleTheme}
    aria-label="Switch between light and dark theme"
  >
    <Moon className="size-5 dark:hidden" />
    <Sun className="hidden size-5 dark:block" />
  </Button>
);

export default ThemeToggle;
