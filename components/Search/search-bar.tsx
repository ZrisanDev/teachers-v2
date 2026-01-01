"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Field, FieldContent } from "@/components/ui/field";
import { ButtonFilter } from "@/components/Home/ButtonFilter";

const universityLabels: Record<string, string> = {
  unmsm: "UNMSM",
  pucp: "PUCP",
  uni: "UNI",
  unalm: "UNALM",
  upn: "UPN",
};

interface SearchBarProps {
  initialProfessor: string;
  initialUniversity: string;
}

export function SearchBar({
  initialProfessor,
  initialUniversity,
}: SearchBarProps) {
  const router = useRouter();
  const [professorName, setProfessorName] = useState(initialProfessor);
  const [selectedUniversity, setSelectedUniversity] =
    useState(initialUniversity);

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
    <div className="mb-6">
      <Field>
        <FieldContent>
          <div className="flex items-center gap-3">
            <div className="flex-1 relative">
              <input
                autoComplete="false"
                type="text"
                placeholder="Nombre del profesor..."
                value={professorName}
                onChange={(e) => setProfessorName(e.target.value)}
                className={`w-full h-12 bg-black/5 dark:bg-white/5 border border-black dark:border-white/10 rounded-xl px-4 text-sm text-foreground placeholder:text-neutral-600 focus:bg-black/8 dark:focus:bg-white/8 focus:border-primary focus:outline-none focus:ring-4 focus:ring-primary/15 transition-all backdrop-blur-sm ${
                  selectedUniversity ? "pr-24" : ""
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
            <ButtonFilter
              professorName={professorName}
              selectedUniversity={selectedUniversity}
              onUniversityChange={setSelectedUniversity}
            />
            <Button
              variant="default"
              onClick={handleSearch}
              disabled={!canSearch}
              className="w-14 h-12 flex items-center justify-center bg-orange-500 rounded-xl hover:bg-orange-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed p-0"
            >
              <Search className="w-5 h-5 text-white" />
            </Button>
          </div>
        </FieldContent>
      </Field>
    </div>
  );
}
