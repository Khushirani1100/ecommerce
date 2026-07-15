interface Props {
    price: number;
  }
  
  const ProductPrice = ({ price }: Props) => {
    return (
      <div className="flex items-center gap-2">
        <span className="text-2xl font-bold text-shop_light_green">
          ${price}
        </span>
      </div>
    );
  };
  
  export default ProductPrice;