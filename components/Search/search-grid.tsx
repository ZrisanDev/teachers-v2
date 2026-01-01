"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Check, Briefcase, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Professor } from "@/lib/services/professors";

interface SearchGridProps {
  results: Professor[];
}

export function SearchGrid({ results }: SearchGridProps) {
  const router = useRouter();

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-muted-foreground mb-4">
          No se encontraron resultados para tu búsqueda
        </p>
        <Button onClick={() => router.push("/")}>Realizar otra búsqueda</Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {results.map((prof) => {
        const initials = prof.name
          .split(" ")
          .slice(0, 2)
          .map((n) => n[0])
          .join("");

        return (
          <Link
            key={prof.id}
            href={`/teacher/${prof.id}`}
            className="group relative bg-card border rounded-xl overflow-hidden hover:shadow-lg hover:border-primary/50 transition-all duration-300 cursor-pointer block"
          >
            {/* Header compacto */}
            <div className="h-16 bg-linear-to-br from-primary/20 via-primary/10 to-transparent relative">
              <div className="absolute -bottom-6 left-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 dark:bg-primary/20 border-3 border-background flex items-center justify-center">
                  <span className="text-base font-bold text-primary">
                    {initials}
                  </span>
                </div>
              </div>
              <div className="absolute top-2 right-2">
                <div
                  className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium backdrop-blur-sm ${
                    prof.isWorking
                      ? "bg-green-500/20 text-green-700 dark:text-green-400 border border-green-500/30"
                      : "bg-orange-500/20 text-orange-700 dark:text-orange-400 border border-orange-500/30"
                  }`}
                >
                  {prof.isWorking ? (
                    <Check className="w-2.5 h-2.5" />
                  ) : (
                    <Briefcase className="w-2.5 h-2.5" />
                  )}
                </div>
              </div>
            </div>

            {/* Contenido compacto */}
            <div className="pt-8 px-4 pb-4">
              {/* Nombre y carrera */}
              <div className="mb-3">
                <h3 className="text-base font-bold mb-0.5 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
                  {prof.name}
                </h3>
                <p className="text-xs text-muted-foreground line-clamp-1">
                  {prof.career}
                </p>
              </div>

              {/* Universidades */}
              <div className="mb-3">
                <div className="flex flex-wrap gap-1.5">
                  {prof.universities.map((uni, index) => (
                    <span
                      key={index}
                      className="text-[10px] font-semibold px-2 py-0.5 bg-primary/5 dark:bg-primary/10 text-primary border border-primary/20 rounded"
                    >
                      {uni}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer con rating */}
              <div className="flex items-center justify-between pt-3 border-t">
                <span className="text-[10px] text-muted-foreground font-medium uppercase tracking-wide">
                  Calificación
                </span>
                <div className="flex items-center gap-1">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={`w-3 h-3 ${
                          star <= Math.round(prof.rating)
                            ? "fill-amber-400 text-amber-400"
                            : "fill-muted text-muted"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm font-bold text-foreground ml-0.5">
                    {prof.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
