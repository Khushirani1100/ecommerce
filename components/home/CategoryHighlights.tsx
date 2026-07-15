import {
    Shirt,
    Laptop,
    Gem,
    ShoppingBag,
  } from "lucide-react";
  
  const categories = [
    {
      title: "Men",
      icon: Shirt,
    },
    {
      title: "Women",
      icon: ShoppingBag,
    },
    {
      title: "Electronics",
      icon: Laptop,
    },
    {
      title: "Jewelry",
      icon: Gem,
    },
  ];
  
  const CategoryHighlights = () => {
    return (
      <div
        className="
        grid
        grid-cols-2
        md:grid-cols-4
        gap-6"
      >
        {categories.map((item) => {
          const Icon = item.icon;
  
          return (
            <div
              key={item.title}
              className="
              rounded-2xl
              border
              bg-white
              p-8
              shadow-sm
              hover:shadow-lg
              transition
              cursor-pointer
              text-center"
            >
              <Icon
                className="
                mx-auto
                mb-4
                h-10
                w-10
                text-shop_light_green"
              />
  
              <h3 className="font-semibold">
                {item.title}
              </h3>
            </div>
          );
        })}
      </div>
    );
  };
  
  export default CategoryHighlights;