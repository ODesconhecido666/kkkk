import Link from "next/link";
import {
  Egg,
  Smartphone,
  Shirt,
  Home,
  Dumbbell,
  Tv,
} from "lucide-react";
import type { Category } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  Egg: <Egg className="h-8 w-8" />,
  Smartphone: <Smartphone className="h-8 w-8" />,
  Shirt: <Shirt className="h-8 w-8" />,
  Home: <Home className="h-8 w-8" />,
  Dumbbell: <Dumbbell className="h-8 w-8" />,
  Tv: <Tv className="h-8 w-8" />,
};

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/?categoria=${category.id}`}
      className="flex flex-col items-center gap-2 rounded-md bg-ml-card p-4 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ml-blue/10 text-ml-blue">
        {iconMap[category.icon] ?? <Egg className="h-8 w-8" />}
      </div>
      <span className="text-center text-sm font-medium text-ml-text">
        {category.name}
      </span>
    </Link>
  );
}
