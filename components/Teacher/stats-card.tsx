import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatItem {
  value: string | number;
  label: string;
}

interface StatsCardProps {
  stats: StatItem[];
}

function getRatingColor(value: string | number, label: string): string {
  // Para Total de Calificaciones y Recomendarían, usar foreground (blanco en oscuro, negro en claro)
  if (
    label.toLowerCase().includes("total") ||
    label.toLowerCase().includes("recomendarían")
  ) {
    return "text-foreground";
  }

  // Solo aplicar color si es la calificación general
  if (!label.toLowerCase().includes("calificación")) {
    return "text-primary";
  }

  const numValue = typeof value === "string" ? parseFloat(value) : value;

  if (numValue >= 0 && numValue <= 2.4) {
    return "text-red-500";
  } else if (numValue >= 2.5 && numValue <= 3.9) {
    return "text-yellow-500";
  } else if (numValue >= 4 && numValue <= 5) {
    return "text-green-500";
  }

  return "text-primary";
}

export function StatsCard({ stats }: StatsCardProps) {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-xl">Estadísticas</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  "text-3xl sm:text-4xl font-bold",
                  getRatingColor(stat.value, stat.label)
                )}
              >
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-medium text-muted-foreground text-center">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
