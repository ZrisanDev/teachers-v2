"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface UniversityInfo {
  name: string;
  department: string;
  level: string;
  rating: number;
}

interface UniversityInfoCardProps {
  universities: UniversityInfo[];
}

export function UniversityInfoCard({ universities }: UniversityInfoCardProps) {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-xl">Información de Universidades</CardTitle>
      </CardHeader>
      <CardContent>

      <Tabs defaultValue="0" className="w-full">
        <TabsList className="w-full justify-start border-b border-border rounded-none bg-transparent h-auto p-0 mb-6 overflow-x-auto">
          {universities.map((uni, index) => (
            <TabsTrigger
              key={index}
              value={index.toString()}
              className="text-sm sm:text-[15px] font-medium text-muted-foreground px-2 sm:px-1 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary data-[state=active]:bg-transparent hover:text-foreground transition-colors whitespace-nowrap"
            >
              {uni.name}
            </TabsTrigger>
          ))}
        </TabsList>

        {universities.map((uni, index) => (
          <TabsContent key={index} value={index.toString()} className="mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8">
              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-medium text-muted-foreground uppercase tracking-wide">
                  Universidad
                </label>
                <div className="text-base font-semibold text-foreground">
                  {uni.name}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-medium text-muted-foreground uppercase tracking-wide">
                  Departamento
                </label>
                <div className="text-base font-semibold text-foreground">
                  {uni.department}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-medium text-muted-foreground uppercase tracking-wide">
                  Nivel
                </label>
                <div className="text-base font-semibold text-foreground">
                  {uni.level}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[13px] font-medium text-muted-foreground uppercase tracking-wide">
                  Calificación
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4"
                        fill={i < Math.floor(uni.rating) ? "#FBBF24" : "none"}
                        stroke="#FBBF24"
                      />
                    ))}
                  </div>
                  <span className="text-base font-semibold text-foreground">
                    {uni.rating.toFixed(1)}
                  </span>
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
      </CardContent>
    </Card>
  );
}
