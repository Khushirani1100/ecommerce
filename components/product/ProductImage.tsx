import Image from "next/image";

interface Props {
  image: string;
  title: string;
}

const ProductImage = ({ image, title }: Props) => {
  return (
    <div className="relative h-64 overflow-hidden">
      <Image
        src={image}
        alt={title}
        fill
        className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
      />
    </div>
  );
};

export default ProductImage;