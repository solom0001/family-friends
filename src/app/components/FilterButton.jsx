
import Image from "next/image";

const FilterButton = ({name}) => {
  return (
    <div className="flex h-full w-fit min-w-0 shrink-0 flex-nowrap items-center gap-2 rounded-[35px] border-1 border-gray-600 p-2">
      <Image
        loading="eager"
        alt="cat"
        src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
        width={50}
        height={50}
        className="aspect-square w-10 rounded-full object-cover"
      />

      <p>{name}</p>
    </div>
  );
};

export default FilterButton;



 