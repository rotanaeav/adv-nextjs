import { Suspense } from "react";
import SingleProductCardComponentRTK from "@/components/rtk/SingleProductCardComponentRTK";

export default function SingleProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <SingleProductCardComponentRTK id={id} />;
}
