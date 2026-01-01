"use client";

import { Star, ThumbsUp, ThumbsDown } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface CommentTag {
  label: string;
  variant?: "primary" | "neutral";
}

interface Comment {
  id: string;
  authorName: string;
  authorAvatar?: string;
  rating: number;
  timestamp: string;
  content: string;
  tags: CommentTag[];
  helpfulVotes: number;
  notHelpfulVotes: number;
}

interface CommentsCardProps {
  comments: Comment[];
}

export function CommentsCard({ comments: initialComments }: CommentsCardProps) {
  const [visibleCount, setVisibleCount] = useState(3);
  const comments = initialComments.slice(0, visibleCount);
  const hasMore = visibleCount < initialComments.length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">
          Calificaciones y Comentarios
        </CardTitle>
      </CardHeader>
      <CardContent>

      <div className="space-y-0">
        {comments.map((comment, index) => (
          <div
            key={comment.id}
            className={cn(
              "py-6",
              index !== comments.length - 1 && "border-b border-border"
            )}
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 mb-3">
              <div className="flex gap-3 items-center">
                {/* Avatar */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                  {comment.authorAvatar ? (
                    <img
                      src={comment.authorAvatar}
                      alt={comment.authorName}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-lg font-semibold text-muted-foreground">
                      {comment.authorName.charAt(0)}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="text-sm sm:text-base font-semibold text-foreground mb-1">
                    {comment.authorName}
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star
                        key={i}
                        className="w-3 h-3 sm:w-3.5 sm:h-3.5"
                        fill={i < comment.rating ? "#FBBF24" : "none"}
                        stroke="#FBBF24"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Timestamp */}
              <span className="text-xs sm:text-[13px] text-muted-foreground">
                {comment.timestamp}
              </span>
            </div>

            {/* Content */}
            <p className="text-sm sm:text-[15px] text-secondary-foreground leading-relaxed mb-3">
              {comment.content}
            </p>

            {/* Tags */}
            {comment.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {comment.tags.map((tag, tagIndex) => (
                  <Badge
                    key={tagIndex}
                    variant={tag.variant === "primary" ? "default" : "outline"}
                    className="px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-[13px]"
                  >
                    {tag.label}
                  </Badge>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
              <span className="text-xs sm:text-sm text-muted-foreground">
                ¿Te fue útil esta calificación?
              </span>
              <div className="flex gap-3">
                <button className="flex items-center gap-1 hover:text-primary transition-colors group">
                  <ThumbsUp className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground group-hover:text-primary" />
                  <span className="text-xs sm:text-sm font-medium text-muted-foreground group-hover:text-primary">
                    {comment.helpfulVotes}
                  </span>
                </button>
                <button className="flex items-center gap-1 hover:text-primary transition-colors group">
                  <ThumbsDown className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground group-hover:text-primary" />
                  <span className="text-xs sm:text-sm font-medium text-muted-foreground group-hover:text-primary">
                    {comment.notHelpfulVotes}
                  </span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

        {/* Load More Button */}
        {hasMore && (
          <button
            onClick={() => setVisibleCount((prev) => prev + 3)}
            className="w-full text-center py-3 sm:py-4 mt-4 text-sm sm:text-[15px] font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            Ver más comentarios
          </button>
        )}
      </CardContent>
    </Card>
  );
}
