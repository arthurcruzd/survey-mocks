import { Link, useLocation } from "react-router-dom";
import { ChevronRight, FlaskConical } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface HeaderProps {
  breadcrumbs?: BreadcrumbItem[];
}

export function Header({ breadcrumbs }: HeaderProps) {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center px-6">
        <Link to="/" className="flex items-center gap-2 mr-8">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
            <FlaskConical className="h-5 w-5" />
          </div>
          <span className="font-semibold text-lg text-text">Survey Forge</span>
        </Link>

        {!isHome && breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center text-sm text-text-muted">
            {breadcrumbs.map((item, index) => (
              <div key={index} className="flex items-center">
                {index > 0 && <ChevronRight className="h-4 w-4 mx-2" />}
                {item.href ? (
                  <Link
                    to={item.href}
                    className="hover:text-text transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-text font-medium">{item.label}</span>
                )}
              </div>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
