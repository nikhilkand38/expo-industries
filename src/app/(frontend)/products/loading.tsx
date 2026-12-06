import { SkeletonGrid } from "@/components/Skeleton";

export default function Loading() {
  return (
    <>
      <div className="h-72 animate-pulse bg-navy-950 md:h-96" />
      <SkeletonGrid count={9} />
    </>
  );
}
