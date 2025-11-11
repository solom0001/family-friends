import Image from 'next/image';
import { FaRegStar } from 'react-icons/fa';
import Link from 'next/link';
import { Suspense } from 'react';

const CardList = async () => {
  return (
    <Suspense fallback={<div>loading products....</div>}>
      <FetchProduct />
    </Suspense>
  );
};

const FetchProduct = async () => {
  const response = await fetch('https://dummyjson.com/products');
  const { products } = await response.json();
  console.log(products);

 const randNumb = () => {
   return Math.floor(Math.random() * 4) + 1;
 };

  const colors = {
    1: 'bg-salmon',
    2: 'bg-yellow',
    3: 'bg-blue',
    4: 'bg-green',
  };
  return products.map((product) => (
    <Link
      key={product.id}
      href={`/detalje/${product.id}`}
      className="transition-all duration-200 ease-in-out hover:scale-105 hover:cursor-pointer"
    >
      <div className="bg-white grid min-h-0 grid-cols-[0.2fr_2fr_0.2fr] grid-rows-[auto_1fr] rounded-[25px] shadow-md [&>*]:col-start-2">
        <div className={`${colors[randNumb()]} col-span-full! grid grid-cols-1 [&>*]:col-start-1 [&>*]:row-start-1 w-full aspect-[1.4/1] rounded-[25px]`}>
          <Image
            loading="eager"
            alt="product picture"
            src={product.thumbnail}
            width={500}
            height={500}
            className="h-auto w-full rounded-[20px] object-cover"
          />

          <div
            className="group m-3 h-fit justify-self-end rounded-full p-2 backdrop-blur-lg bg-white/20"
            // onClick={(e) => {
            //   e.preventDefault();
            //   e.stopPropagation();
            //   handleFavorite(id);
            // }}
          >
            <FaRegStar
              full
              className="text-white transition-all duration-300 ease-in-out group-hover:scale-105"
            />
          </div>
        </div>
        <div className="cols-span-2 col-start-2 mt-4 grid w-full grid-cols-[minmax(0,90px)_minmax(0,55px)] pb-4 overflow-hidden">
          <span className="flex flex-wrap">
            <h3 className="max-w-">{product.title.slice(0,12)}</h3>
            <p>{product.price}</p>
          </span>
          <p className="justify-self-end">{product.category}</p>
        </div>
      </div>
    </Link>
  ));
};

export default CardList;
