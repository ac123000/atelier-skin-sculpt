import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "./Logo";
import { NAV_LINKS } from "@/lib/site";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="shell flex h-[74px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((group) =>
            group.items ? (
              <DropdownMenu key={group.label}>
                <DropdownMenuTrigger className="flex items-center gap-1.5 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-foreground/80 transition-colors hover:text-foreground data-[state=open]:text-foreground">
                  {group.label}
                  <ChevronDown className="h-3 w-3" strokeWidth={1.5} />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="w-64 border-border bg-card p-1.5"
                >
                  {group.items.map((item) => (
                    <DropdownMenuItem
                      key={item.label}
                      asChild
                      className="cursor-pointer rounded-none px-3 py-2.5 text-sm text-foreground/80 focus:bg-secondary focus:text-foreground"
                    >
                      <Link to={item.to} hash={item.hash}>
                        {item.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={group.label}
                to={group.to}
                className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-foreground/80 transition-colors hover:text-foreground"
              >
                {group.label}
              </Link>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-border lg:hidden"
              >
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full max-w-sm overflow-y-auto border-border bg-background px-0"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex flex-col gap-9 px-7 py-8">
                <Logo />
                {NAV_LINKS.map((group) => (
                  <div key={group.label}>
                    {group.items ? (
                      <>
                        <p className="eyebrow">{group.label}</p>
                        <ul className="mt-3 space-y-3">
                          {group.items.map((item) => (
                            <li key={item.label}>
                              <Link
                                to={item.to}
                                hash={item.hash}
                                onClick={() => setOpen(false)}
                                className="font-display text-xl uppercase tracking-[0.1em] text-foreground/85"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </>
                    ) : (
                      <Link
                        to={group.to}
                        onClick={() => setOpen(false)}
                        className="font-display text-xl uppercase tracking-[0.1em] text-foreground/85"
                      >
                        {group.label}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="border-t border-border pt-6">
                  <Link
                    to="/book"
                    onClick={() => setOpen(false)}
                    className="btn btn-solid w-full"
                  >
                    Book
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}