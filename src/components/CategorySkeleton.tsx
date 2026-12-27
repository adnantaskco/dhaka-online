import { Container } from "./Container";

const block = "animate-pulse rounded-[2px] bg-[#F0F0F2] motion-reduce:animate-none";

/** Same layout as CategoryListingClient, so little moves when products arrive. */
export function CategorySkeleton() {
  return (
    <Container className="min-h-screen pt-5 pb-16">
      <p role="status" className="sr-only">
        Loading products
      </p>
      <div aria-hidden="true">
        <div className={`h-4 w-48 ${block}`} />
        <div className={`mt-3 h-8 w-64 ${block}`} />
        <div className={`mt-2 h-4 w-full max-w-md ${block}`} />
        <div className="mt-6 flex gap-6 overflow-hidden">
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className={`h-[84px] w-[84px] shrink-0 !rounded-full sm:h-[100px] sm:w-[100px] ${block}`}
            />
          ))}
        </div>
        <div className={`mt-14 h-10 ${block}`} />
        <div className="mt-6 grid gap-7 lg:grid-cols-[225px_minmax(0,1fr)]">
          <div className={`hidden h-96 lg:block ${block}`} />
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {Array.from({ length: 10 }, (_, i) => (
              <div key={i}>
                <div className={`aspect-[3/4] ${block}`} />
                <div className={`mt-3 h-4 w-4/5 ${block}`} />
                <div className={`mt-2 h-5 w-1/2 ${block}`} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </Container>
  );
}
