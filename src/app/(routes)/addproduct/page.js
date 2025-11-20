'use client';

import { useActionState } from 'react';
import submiitProduct from '@/app/action/action';

const addProduct = () => {
  const [state, postProduct] = useActionState(submiitProduct, { error: {} });
  console.log(state.productName);
  return (
    <div>
      <form action={postProduct} className="">
        {state.success && <p className="text-green-300!">Tilykke din formular er sendt..</p>}
        {state.error?.productName && <p className="text-red-300!">{state.error.productName}</p>}
        <input
          type="text"
          name="productname"
          placeholder="Product Name"
          defaultValue={state.productName}
          className="m-2 border-2 p-4 text-white"
        ></input>
        <button type="submit" className="border-2 p-4">
          Add product
        </button>
      </form>
    </div>
  );
};

export default addProduct;
