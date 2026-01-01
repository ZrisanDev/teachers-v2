import { Header } from "@/components/Layout/header";
import { SearchResults } from "@/components/Search/search-results";
import { redirect } from "next/navigation";

interface SearchPageProps {
  searchParams: Promise<{
    professor?: string;
    university?: string;
  }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const professor = params.professor;
  const university = params.university;

  // Redirigir a home si no hay parámetros de búsqueda
  if (!professor || !university) {
    redirect("/");
  }

  return (
    <div className="min-h-screen bg-background">
      <SearchResults professor={professor} university={university} />
    </div>
  );
}
