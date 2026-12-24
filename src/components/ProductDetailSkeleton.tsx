import { Container } from "./Container";

const block = "animate-pulse rounded-[2px] bg-[#F0F0F2] motion-reduce:animate-none";

/** Same grid as ProductDetailClient, so nothing jumps when the product arrives. */
export function ProductDetailSkeleton() {
  return (
    <Container className="min-h-screen pt-5 pb-16">
      <p role="status" className="sr-only">
        Loading product
      </p>
      <div aria-hidden="true">
        <div className={`mb-5 h-4 w-56 ${block}`} />
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_250px] xl:grid-cols-[minmax(0,1fr)_310px]">
          <div className="grid items-start gap-6 md:grid-cols-2 xl:gap-8">
            <div className={`aspect-square ${block}`} />
            <div className="space-y-4">
              <div className={`h-8 w-4/5 ${block}`} />
              <div className={`h-4 w-32 ${block}`} />
              <div className={`h-16 ${block}`} />
              <div className={`h-9 w-40 ${block}`} />
              <div className={`h-11 w-36 ${block}`} />
              <div className={`h-11 ${block}`} />
              <div className={`h-11 ${block}`} />
            </div>
          </div>
          <div className="hidden space-y-4 lg:block">
            <div className={`h-52 ${block}`} />
            <div className={`h-96 ${block}`} />
          </div>
        </div>
      </div>
    </Container>
  );
}
