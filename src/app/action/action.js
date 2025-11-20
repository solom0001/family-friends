'use server';
const submiitProduct = async (prevState, formData) => {
  const error = {};
  const productName = formData.get('productname');
  if (!productName) {
    error.productName = 'feltet skal udfyldes';
  } else if (productName.length < 5) {
    error.productName = 'Navnet skal indeholde mindst 5 bogstaver';
  }
  if (Object.keys(error).length > 0) {
    return { error, productName };
  }
  return { success: true };
};

export default submiitProduct;
