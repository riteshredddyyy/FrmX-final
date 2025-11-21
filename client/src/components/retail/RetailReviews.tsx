import { Card } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

interface RetailReviewsProps {
  productId: string;
}

// Mock reviews data - in production, fetch from API
const mockReviews = [
  {
    id: "1",
    author: "Priya S.",
    rating: 5,
    comment: "Fresh and high quality! Will order again.",
    date: "2 days ago",
  },
  {
    id: "2",
    author: "Rahul M.",
    rating: 4,
    comment: "Good quality produce, arrived on time.",
    date: "1 week ago",
  },
  {
    id: "3",
    author: "Anjali K.",
    rating: 5,
    comment: "Excellent! Very fresh and well packaged.",
    date: "2 weeks ago",
  },
];

export function RetailReviews({ productId }: RetailReviewsProps) {
  return (
    <div className="space-y-4">
      {mockReviews.map((review) => (
        <Card key={review.id} className="p-6">
          <div className="flex items-start gap-4">
            <Avatar>
              <AvatarFallback>{review.author[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-neutral-900">{review.author}</h4>
                <span className="text-xs text-neutral-500">{review.date}</span>
              </div>
              <div className="flex items-center gap-1 mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-neutral-400"
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-neutral-700">{review.comment}</p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
