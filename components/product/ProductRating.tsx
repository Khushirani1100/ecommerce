import { Star } from "lucide-react";

interface Props {
  rate: number;
  count: number;
}

const ProductRating = ({ rate, count }: Props) => {
  return (
    <div className="flex items-center gap-1">
      <Star
        className="fill-yellow-400 text-yellow-400"
        size={16}
      />

      <span className="text-sm font-medium">
        {rate}
      </span>

      <span className="text-xs text-gray-500">
        ({count})
      </span>
    </div>
  );
};

export default ProductRating;