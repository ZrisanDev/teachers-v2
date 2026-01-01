"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { searchProfessors, type Professor } from "@/lib/services/professors";
import { SearchHeader } from "./search-header";
import { SearchBar } from "./search-bar";
import { SearchGrid } from "./search-grid";

interface SearchResultsProps {
  professor: string;
  university: string;
}

export function SearchResults({ professor, university }: SearchResultsProps) {
  const router = useRouter();
  const [results, setResults] = useState<Professor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchResults = async () => {
      setLoading(true);
      setError(null);

      try {
        const data = await searchProfessors({
          professor,
          university,
        });
        setResults(data);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Error al realizar la búsqueda"
        );
      } finally {
        setLoading(false);
      }
    };

    if (professor && university) {
      fetchResults();
    }
  }, [professor, university]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-100 gap-4">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <p className="text-muted-foreground">Buscando profesores...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-100 gap-4">
        <div className="text-center">
          <p className="text-lg font-semibold text-destructive mb-2">
            Error en la búsqueda
          </p>
          <p className="text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => router.push("/")}>Volver al inicio</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-4 pt-24 sm:pt-28 pb-8">
      <SearchHeader professor={professor} />
      <SearchBar initialProfessor={professor} initialUniversity={university} />
      <div className="w-full lg:w-[90%] mx-auto">
        <SearchGrid results={results} />
      </div>
    </div>
  );
}
