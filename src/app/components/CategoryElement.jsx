'use client';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const CategoryElement = ({ category }) => {
  const router = useRouter();
  const handlePush = () => {};

  return (
    <div
      onClick={() => router.push(`?category=${category}`)}
      className="hover:border-primary flex h-full w-fit min-w-0 shrink-0 flex-nowrap items-center gap-2 rounded-[35px] border-1 border-gray-600 p-2 hover:cursor-pointer"
      /* */
    >
      <Image
        loading="eager"
        alt="cat"
        src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp"
        width={50}
        height={50}
        className="aspect-square w-10 rounded-full object-cover"
      />

      <p>{category}</p>
    </div>
  );
};

export default CategoryElement;
