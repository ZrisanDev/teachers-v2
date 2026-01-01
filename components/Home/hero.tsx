"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { ButtonFilter } from "@/components/Home/ButtonFilter";
import { Button } from "../ui/button";

const universityLabels: Record<string, string> = {
  unmsm: "UNMSM",
  pucp: "PUCP",
  uni: "UNI",
  unalm: "UNALM",
  upn: "UPN",
};

export function Hero() {
  const router = useRouter();
  const [professorName, setProfessorName] = useState("");
  const [selectedUniversity, setSelectedUniversity] = useState("");

  const canSearch = professorName.trim() !== "" && selectedUniversity !== "";

  const handleSearch = () => {
    if (canSearch) {
      const params = new URLSearchParams({
        professor: professorName.trim(),
        university: selectedUniversity,
      });
      router.push(`/search?${params.toString()}`);
    }
  };

  const handleClearFilter = () => {
    setSelectedUniversity("");
  };

  return (
    <div className="flex items-center justify-center min-h-screen px-5 py-20 sm:py-0">
      <div className="flex flex-col items-start w-full sm:w-auto">
        <h1 className="flex flex-col items-start mb-6 sm:mb-8">
          <span className="text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-black text-foreground leading-none tracking-[-1px] sm:tracking-[-2px]">
            BUSCA
          </span>
          <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 items-center">
            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-black text-foreground leading-none tracking-[-1px] sm:tracking-[-2px]">
              A TU
            </span>
            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-[84px] font-black text-primary leading-none tracking-[-1px] sm:tracking-[-2px]">
              PROFESOR
            </span>
          </div>
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 sm:mb-12 max-w-full sm:max-w-175">
          Encuentra información detallada de profesores para inscribirte en sus
          clases. Filtra por universidad y curso para encontrar la mejor opción
          para ti.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-full sm:max-w-175">
          <div className="flex-1 relative">
            <input
              autoComplete="false"
              type="text"
              placeholder="Nombre del profesor..."
              value={professorName}
              onChange={(e) => setProfessorName(e.target.value)}
              className={`w-full bg-black/5 dark:bg-white/5 border border-black dark:border-white/10 rounded-xl px-4 sm:px-6 py-3.5 sm:py-4.5 text-sm sm:text-base text-foreground placeholder:text-neutral-600 focus:bg-black/8 dark:focus:bg-white/8 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15 transition-all backdrop-blur-sm ${
                selectedUniversity ? "pr-24 sm:pr-28" : ""
              }`}
            />
            {selectedUniversity && (
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5 bg-primary/10 dark:bg-primary/20 border border-primary/30 rounded-md px-2 py-1">
                <span className="text-xs font-medium text-primary">
                  {universityLabels[selectedUniversity]}
                </span>
                <button
                  onClick={handleClearFilter}
                  className="hover:bg-primary/20 rounded-sm p-0.5 transition-colors"
                  aria-label="Limpiar filtro"
                >
                  <X className="w-3 h-3 text-primary" />
                </button>
              </div>
            )}
          </div>
          <div className="flex gap-3">
            <ButtonFilter
              professorName={professorName}
              selectedUniversity={selectedUniversity}
              onUniversityChange={setSelectedUniversity}
            />
            <Button
              variant={"default"}
              onClick={handleSearch}
              disabled={!canSearch}
              className="flex-1 sm:flex-none w-auto sm:w-14 h-12 sm:h-14 flex items-center justify-center bg-orange-500 rounded-xl hover:bg-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Search className="w-5 h-5 text-white" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
