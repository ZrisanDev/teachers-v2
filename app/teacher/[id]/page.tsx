import { TeacherHeader } from "@/components/Teacher/teacher-header";
import { StatsCard } from "@/components/Teacher/stats-card";
import { TagsCard } from "@/components/Teacher/tags-card";
import { UniversityInfoCard } from "@/components/Teacher/university-info-card";
import { CommentsCard } from "@/components/Teacher/comments-card";

interface TeacherPageProps {
  params: Promise<{
    id: string;
  }>;
}

// Esta es data de ejemplo - en producción vendría de una API
async function getTeacherData(id: string) {
  // Simulamos una llamada a API
  return {
    name: "Dr. María González",
    subjects: "Matemáticas Avanzadas, Cálculo I, Cálculo II, Álgebra Lineal",
    rating: 4.5,
    avatarUrl: undefined,
    stats: [
      { value: "4.5", label: "Calificación General" },
      { value: "250", label: "Total de Calificaciones" },
      { value: "85%", label: "Recomendarían" },
    ],
    tags: [
      { label: "Explica muy bien", variant: "primary" as const },
      { label: "Exámenes difíciles", variant: "neutral" as const },
      { label: "Disponible fuera de clase", variant: "primary" as const },
      { label: "Mucha tarea", variant: "neutral" as const },
      { label: "Material útil", variant: "primary" as const },
      { label: "Inspirador", variant: "primary" as const },
    ],
    universities: [
      {
        name: "Universidad Nacional Autónoma",
        department: "Ciencias Exactas",
        level: "Pregrado",
        rating: 4.5,
      },
      {
        name: "Instituto Tecnológico",
        department: "Ingeniería",
        level: "Pregrado y Posgrado",
        rating: 4.7,
      },
    ],
    comments: [
      {
        id: "1",
        authorName: "Juan Pérez",
        rating: 5,
        timestamp: "Hace 2 semanas",
        content:
          "Excelente profesora, explica de manera muy clara y siempre está dispuesta a ayudar. Sus clases son dinámicas y hace que temas complejos sean más fáciles de entender. Recomendada 100%.",
        tags: [
          { label: "Explica muy bien", variant: "primary" as const },
          { label: "Disponible", variant: "primary" as const },
        ],
        helpfulVotes: 24,
        notHelpfulVotes: 2,
      },
      {
        id: "2",
        authorName: "Ana Martínez",
        rating: 4,
        timestamp: "Hace 1 mes",
        content:
          "Buena profesora pero los exámenes son bastante exigentes. Si estudias y asistes a clase regularmente, definitivamente puedes aprobar. Sus explicaciones son claras.",
        tags: [
          { label: "Exámenes difíciles", variant: "neutral" as const },
          { label: "Mucha tarea", variant: "neutral" as const },
        ],
        helpfulVotes: 18,
        notHelpfulVotes: 5,
      },
      {
        id: "3",
        authorName: "Carlos Rodríguez",
        rating: 5,
        timestamp: "Hace 2 meses",
        content:
          "Una de las mejores profesoras que he tenido. Se nota su pasión por enseñar y siempre busca formas creativas de explicar los conceptos. Además, es muy justa con las calificaciones.",
        tags: [
          { label: "Inspirador", variant: "primary" as const },
          { label: "Material útil", variant: "primary" as const },
        ],
        helpfulVotes: 31,
        notHelpfulVotes: 1,
      },
      {
        id: "4",
        authorName: "Laura Sánchez",
        rating: 4,
        timestamp: "Hace 3 meses",
        content:
          "Muy buena profesora, pero hay que dedicarle tiempo a la materia. Las tareas son pesadas pero valen la pena porque realmente aprendes.",
        tags: [{ label: "Mucha tarea", variant: "neutral" as const }],
        helpfulVotes: 15,
        notHelpfulVotes: 3,
      },
      {
        id: "5",
        authorName: "Miguel Torres",
        rating: 5,
        timestamp: "Hace 4 meses",
        content:
          "Increíble profesora! Sus clases son las mejores. Siempre está dispuesta a aclarar dudas y se nota que le importa que todos entiendan.",
        tags: [
          { label: "Explica muy bien", variant: "primary" as const },
          { label: "Disponible fuera de clase", variant: "primary" as const },
        ],
        helpfulVotes: 28,
        notHelpfulVotes: 0,
      },
    ],
  };
}

export default async function TeacherPage({ params }: TeacherPageProps) {
  const { id } = await params;
  const teacher = await getTeacherData(id);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto py-6 sm:py-8 md:py-10 px-4 sm:px-6 md:px-8">
        <TeacherHeader
          name={teacher.name}
          subjects={teacher.subjects}
          rating={teacher.rating}
          avatarUrl={teacher.avatarUrl}
        />

        <StatsCard stats={teacher.stats} />

        <TagsCard tags={teacher.tags} />

        <UniversityInfoCard universities={teacher.universities} />

        <CommentsCard comments={teacher.comments} />
      </div>
    </div>
  );
}
