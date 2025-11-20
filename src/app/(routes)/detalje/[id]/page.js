import Link from 'next/link';
import Image from 'next/image';
//-----------icon imports
import { CiHome } from 'react-icons/ci';
import { FaRegStar } from 'react-icons/fa';
import { LuMessageCircle } from 'react-icons/lu';
import { IoIosArrowBack } from 'react-icons/io';
import { FiBell } from 'react-icons/fi';
import { Suspense } from 'react';
import FavoritElement from '@/components/FavoritElement';

export default async function detalje({ params }) {
  const { id } = await params;
  const response = await fetch(`https://dummyjson.com/products/${id}`);
  const product = await response.json();

  const randNumb = () => {
    return Math.floor(Math.random() * 4) + 1;
  };

  const colors = {
    1: 'bg-salmon',
    2: 'bg-yellow',
    3: 'bg-blue',
    4: 'bg-green',
  };

  return (
    <Suspense fallback={<div>loading products....</div>}>
      <div className="relative flex h-full max-w-[375px] min-w-0 flex-col overflow-hidden bg-white">
        <header className="bg-primary/10 flex items-center justify-between px-4 py-2">
          <Link href="/">
            <h3 className="text-6xl">FamilyFriends</h3>
          </Link>

          <FiBell size={30} className="icon" />
        </header>

        <div className="bg-primary/10 flex h-full flex-col px-4">
          <div
            className={` ${colors[randNumb()]} grid grid-cols-1 grid-rows-1 items-center overflow-hidden rounded-4xl [&>*]:col-1 [&>*]:row-1`}
          >
            <div className="col-span-full h-full w-full">
              <Image
                loading="eager"
                alt="cat"
                src={product.thumbnail}
                width={500}
                height={1000}
                className="h-full w-full rounded-[20px] object-cover object-center"
              />
            </div>
            <div className="grid h-full grid-cols-[2fr_1fr]">
              <Link href="/">
                <div className="group m-3 h-fit w-fit justify-self-start rounded-full bg-white/65 p-2 backdrop-blur-sm">
                  <IoIosArrowBack
                    size={25}
                    full
                    className="icon text-black transition-all duration-300 ease-in-out group-hover:scale-120"
                  />
                </div>
              </Link>
              <div className="group m-3 h-fit w-fit justify-self-end rounded-full bg-white/20 p-2 backdrop-blur-lg">
              
                <FavoritElement
                  id={product.id}
                  size={25}
                  full
                  className="text-white transition-all duration-300 ease-in-out group-hover:scale-105"
                />
              </div>
              <div className="m-4 flex w-fit flex-nowrap gap-2 place-self-end justify-self-start rounded-[20px] bg-white/10 p-4 backdrop-blur-lg">
                <Image
                  loading="eager"
                  alt="cat"
                  src={product.thumbnail}
                  width={50}
                  height={50}
                  className="aspect-[1/1.1] w-8 rounded-[10px] object-cover"
                />

                <p className="text-sm text-white!">{product.tags[1]}</p>
              </div>
            </div>
          </div>

          <div className="text-sec my-2 flex flex-col py-4">
            <h2 className="[--flow-space:1.5rlh]">{product.title}</h2>

            <p className="text-base! text-gray-600!">{product.description} </p>

            <p>Listed at {product.meta.updatedAt}</p>

            <a
              href="#0"
              className="bg-primary w-full rounded-full px-8 py-4 text-center text-white"
            >
              Adopter Samojed Willie
            </a>
          </div>
        </div>
      </div>
    </Suspense>
  );
}
