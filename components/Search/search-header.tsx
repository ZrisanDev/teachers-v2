"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SearchHeaderProps {
  professor: string;
}

export function SearchHeader({ professor }: SearchHeaderProps) {
  const router = useRouter();

  return (
    <div className="flex items-center gap-4 mb-6">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => router.push("/")}
        className="shrink-0"
      >
        <ArrowLeft className="w-5 h-5" />
      </Button>
      <div>
        <h1 className="text-2xl font-bold">Resultados de búsqueda</h1>
        <p className="text-sm text-muted-foreground">
          Buscando "{professor}"
        </p>
      </div>
    </div>
  );
}
