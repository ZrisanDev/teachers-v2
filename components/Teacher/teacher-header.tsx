"use client";

import { Star, Edit, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface TeacherHeaderProps {
  name: string;
  subjects: string;
  rating: number;
  avatarUrl?: string;
}

export function TeacherHeader({
  name,
  subjects,
  rating,
  avatarUrl,
}: TeacherHeaderProps) {
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(rating));

  return (
    <div className="mt-10">
      {/* Back Button */}
      <Link
        href="/search"
        className="flex items-center gap-2 mb-8 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4.5 h-4.5" />
        <span className="text-[15px] font-medium">Regresar</span>
      </Link>

      {/* Professor Header */}
      <Card className="p-4 sm:p-6 md:p-8 mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center min-w-0 w-full md:w-auto">
          {/* Avatar */}
          <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-30 md:h-30 rounded-full bg-linear-to-br from-yellow-200 to-red-300 p-2 flex items-center justify-center flex-shrink-0">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <div className="w-full h-full rounded-full bg-muted flex items-center justify-center text-4xl font-bold text-muted-foreground">
                {name.charAt(0)}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col gap-2 flex-1 min-w-0">
            <h1 className="text-xl sm:text-2xl md:text-[28px] font-bold text-foreground mb-1">
              {name}
            </h1>
            <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed mb-2">
              {subjects}
            </p>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                {stars.map((filled, index) => (
                  <Star
                    key={index}
                    className="w-4.5 h-4.5"
                    fill={filled ? "#FBBF24" : "none"}
                    stroke="#FBBF24"
                  />
                ))}
              </div>
              <span className="text-base font-semibold text-foreground">
                {rating.toFixed(1)}
              </span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full md:w-auto">
          <Button
            variant="outline"
            className="flex items-center justify-center gap-2 rounded-xl px-4 sm:px-5 py-2.5 sm:py-3 text-sm sm:text-base w-full sm:w-auto"
          >
            <svg className="w-4.5 h-4.5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="text-sm sm:text-[15px] font-medium">Buscar en Google</span>
          </Button>
          <Button className="flex items-center justify-center gap-2 rounded-xl px-4 sm:px-6 py-2.5 sm:py-3 bg-primary hover:bg-primary/90 text-sm sm:text-base w-full sm:w-auto">
            <Edit className="w-4.5 h-4.5" />
            <span className="text-sm sm:text-[15px] font-semibold">Calificar</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
