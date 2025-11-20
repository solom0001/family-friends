import Image from 'next/image';
import { FaRegStar } from 'react-icons/fa';
import Link from 'next/link';
import { Suspense } from 'react';
import FavoritElememt from './FavoritElement';

const CardList = async ({ category }) => {
  return (
    <Suspense fallback={<div>loading products....</div>}>
      <FetchProduct category={category} />
    </Suspense>
  );
};

const FetchProduct = async ({ category }) => {
  const url = category
    ? `https://dummyjson.com/products/category/${category}`
    : 'https://dummyjson.com/products';

  const response = await fetch(url);
  const { products } = await response.json();
  // console.log(products);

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
      <div className="grid min-h-0 grid-cols-[0.2fr_2fr_0.2fr] grid-rows-[auto_1fr] rounded-[25px] bg-white shadow-md [&>*]:col-start-2">
        <div
          className={`${colors[randNumb()]} col-span-full! grid aspect-[1.4/1] w-full grid-cols-1 rounded-[25px] [&>*]:col-start-1 [&>*]:row-start-1`}
        >
          <Image
            loading="eager"
            alt="product picture"
            src={product.thumbnail}
            width={500}
            height={500}
            className="h-auto w-full rounded-[20px] object-cover"
          />

          <div
            className="group m-3 h-fit justify-self-end rounded-full bg-white/20 p-2 backdrop-blur-lg"
            // onClick={(e) => {
            //   e.preventDefault();
            //   e.stopPropagation();
            //   handleFavorite(id);
            // }}
          >
            {/* <FaRegStar className="text-white transition-all duration-300 ease-in-out group-hover:scale-105" /> */}
            <FavoritElement id={product.id} />
          </div>
        </div>
        <div className="cols-span-2 col-start-2 mt-4 grid w-full grid-cols-[minmax(0,90px)_minmax(0,55px)] overflow-hidden pb-4">
          <span className="flex flex-wrap">
            <h3 className="max-w-">{product.title.slice(0, 12)}</h3>
            <p>{product.price}</p>
          </span>
          <p className="justify-self-end">{product.category}</p>
        </div>
      </div>
    </Link>
  ));
};

export default CardList;
