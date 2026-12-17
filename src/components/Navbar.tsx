import Logo from "./Logo";

interface NavBarProps {
  children: React.ReactNode;
}

export default function NavBar({ children }: NavBarProps) {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 shadow-xl shadow-black/20 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-3 sm:px-6 md:flex-row md:items-center md:gap-6 lg:px-8">
        <Logo />

        <div className="flex w-full flex-1 flex-col gap-3 sm:flex-row sm:items-center md:justify-center">
          {children}
        </div>
      </div>
    </nav>
  );
}
