import Image from 'next/image';
import Link from 'next/link';

import FilterButton from './components/FilterButton';

//-----------icon imports
import { CiHome } from 'react-icons/ci';
import { FaRegStar } from 'react-icons/fa';
import { LuMessageCircle } from 'react-icons/lu';
import { RxPerson } from 'react-icons/rx';
import { FiBell } from 'react-icons/fi';
import CardList from './components/CardList';
import CategoryList from './components/CategoryList';
import { Suspense } from 'react';

export default function Home({ searchParams }) {
  return (
    <div className="relative flex h-screen max-w-[375px] min-w-0 flex-col overflow-hidden bg-white">
      <header className="bg-primary/10 flex items-center justify-between px-4 py-2">
        <Link href="/">
          <h3 className="text-6xl">FamilyFriends</h3>
        </Link>

        <FiBell size={30} className="icon" />
      </header>
      <main className="bg-primary/10 scrollbar-none flex-1 overflow-y-auto px-4 py-4">
        <div className="mb-10 flex h-fit w-full [touch-action:pan-x] snap-x snap-mandatory flex-nowrap gap-2 space-x-4 overflow-x-auto overscroll-x-contain">
          {/* <FilterButton name="Katte" />
          <FilterButton name="Hunde" />
          <FilterButton name="Skillepadde" />
          <FilterButton name="Slange" />
          <FilterButton name="Slange" />
          <FilterButton name="Slange" />
          <FilterButton name="Slange" /> */}
          <CategoryList />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Suspense>
            <ProductListContainer searchParams={searchParams} />
          </Suspense>
        </div>
      </main>

      <nav className="row fixed bottom-0 flex w-[375px] min-w-0 p-4 backdrop-blur-lg">
        <ul className="flex w-full flex-nowrap justify-around">
          <li className="icon">
            <CiHome size={30} />
          </li>
          <li className="icon">
            <FaRegStar size={30} />
          </li>
          <li className="icon">
            <LuMessageCircle size={30} />
          </li>
          <li className="icon">
            <RxPerson size={30} />
          </li>
        </ul>
      </nav>
    </div>
  );
}

async function ProductListContainer({ searchParams }) {
  const { category } = await searchParams;
  // console.log(category);
  return <CardList category={category} />;
}
