import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Tag {
  label: string;
  variant?: "primary" | "neutral";
}

interface TagsCardProps {
  tags: Tag[];
}

export function TagsCard({ tags }: TagsCardProps) {
  return (
    <Card className="mb-6">
      <CardHeader>
        <CardTitle className="text-xl">
          Características más mencionadas
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          {tags.map((tag, index) => (
            <Badge
              key={index}
              variant="outline"
              className="px-4 py-2 text-sm bg-muted/30 border-border"
            >
              {tag.label}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
