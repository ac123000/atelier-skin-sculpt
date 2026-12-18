import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { BOOK_PATHS } from "@/lib/site";
import { track } from "@/lib/tracking";

export function BookDialog({ variant = "solid", label = "Book", className = "" }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          className={`btn ${variant === "solid" ? "btn-solid" : "btn-outline"} btn-sm ${className}`}
          aria-label="Book a facial, a private session or a mat class"
        >
          {label}
        </button>
      </DialogTrigger>
      <DialogContent className="border-border bg-card sm:max-w-lg">
        <DialogHeader className="text-left">
          <p className="eyebrow">Two houses, one address</p>
          <DialogTitle className="display mt-2 text-3xl">What are you booking?</DialogTitle>
          <DialogDescription className="pt-2 text-sm leading-relaxed text-foreground/70">
            Each house books on its own. Facials never require a Pilates membership.
          </DialogDescription>
        </DialogHeader>
        <div className="mt-2 grid gap-3">
          {BOOK_PATHS.map((path) => (
            <Link
              key={path.to}
              to={path.to}
              onClick={() => track("booking_start", { house: path.house, service: path.label })}
              className="group flex items-center justify-between gap-4 border border-border px-5 py-4 transition-colors hover:bg-secondary"
            >
              <span>
                <span className="eyebrow block">{path.house}</span>
                <span className="mt-1.5 block font-display text-xl uppercase tracking-[0.12em]">
                  {path.label}
                </span>
                <span className="mt-1 block text-xs text-foreground/60">{path.note}</span>
              </span>
              <ArrowRight
                className="h-4 w-4 flex-none text-foreground/60 transition-transform group-hover:translate-x-1 group-hover:text-foreground"
                strokeWidth={1.5}
              />
            </Link>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}