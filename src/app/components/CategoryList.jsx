import { Suspense } from 'react';
import Image from 'next/image';
import CategoryElement from './CategoryElement';

const CategoryList = async () => {
  return (
    <Suspense fallback={<div>loading list....</div>}>
      <FetchCategory />
    </Suspense>
  );
};

const FetchCategory = async () => {
  'use server';

  const response = await fetch('https://dummyjson.com/products/category-list');
  const categories = await response.json();
  //   console.log('categories: ', categories);

  return categories.map((category) => (
    <CategoryElement category={category} key={category} />
    // <div
    //   key={category}
    //   className="flex h-full w-fit min-w-0 shrink-0 flex-nowrap items-center gap-2 rounded-[35px] border-1 border-gray-600 p-2"
    // >
    //   <Image
    //     loading="eager"
    //     alt="category pic"
    //     src="https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp"
    //     width={50}
    //     height={50}
    //     className="aspect-square w-10 rounded-full object-cover"
    //   />
    //   <p>{category}</p>
    // </div>
  ));
};

export default CategoryList;
