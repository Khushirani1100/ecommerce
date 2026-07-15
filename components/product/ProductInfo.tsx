export default function ProductInfo({
  title,
  category,
}: {
  title: string;
  category: string;
}) {
  return (
    <div className="mb-4">
      <p className="mb-2 text-xs uppercase tracking-wide text-gray-500">
        {category}
      </p>

      <h3
        className="
          line-clamp-2
          min-h-[56px]
          text-lg
          font-semibold
          leading-7
        "
      >
        {title}
      </h3>
    </div>
  );
}