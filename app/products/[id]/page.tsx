import React from "react";

type ProductParams = { id: string; slug: string };

const Product = async ({ params }: { params: Promise<ProductParams> }) => {
  const resolvedParams = await params;
  console.log(resolvedParams);
  return <div> product details page {Number(resolvedParams.id)} </div>;
};

export default Product;
