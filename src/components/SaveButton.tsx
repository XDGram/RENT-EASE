"use client";

import { Heart } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function SaveButton({ id, className, withLabel = false }: { id: string; className?: string; withLabel?: boolean }) {
  const { isSaved, toggleSaved } = useStore();
  const saved = isSaved(id);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleSaved(id);
      }}
      aria-pressed={saved}
      aria-label={saved ? "Remove from saved" : "Save apartment"}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full transition active:scale-90",
        withLabel ? "btn-ghost" : "h-10 w-10 bg-white/90 backdrop-blur hover:bg-white",
        className,
      )}
    >
      <Heart className={cn("h-[18px] w-[18px] transition", saved ? "fill-brand text-brand" : "text-ink")} />
      {withLabel && (saved ? "Saved" : "Save")}
    </button>
  );
}
