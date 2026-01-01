import { ThemeToggle } from "@/components/Layout/theme-toggle";

export function Header() {
  return (
    <header className="fixed top-0 w-full h-16 sm:h-20 px-5 sm:px-8 md:px-12 flex items-center justify-between z-50 bg-background/95 backdrop-blur-sm ">
      <div className="flex items-center">
        <span className="text-lg sm:text-xl md:text-[22px] font-bold text-foreground tracking-tight">
          Teachers
        </span>
      </div>
      <nav className="flex items-center gap-3 sm:gap-4 md:gap-6">
        <ThemeToggle />
        <button className="text-sm sm:text-base font-semibold text-foreground hover:text-primary transition-colors px-3 sm:px-4 md:px-5 py-2 sm:py-2.5">
          Log in
        </button>
      </nav>
    </header>
  );
}
