export default function Home() {
  return (
    <div className="flex w-full flex-col items-center-safe gap-2 bg-neutral-900">
      <section className="container flex h-screen justify-center-safe bg-white">
        <div className="relative flex h-full w-full bg-cover p-4">
          <div className="relative flex h-full w-full">
            <img
              className="h-full w-full rounded-2xl bg-cover"
              src="/foto1.jpg"
              alt=""
            />
            <div className="absolute bottom-0 flex h-80 w-full p-4">
              <div className="w-full rounded-2xl bg-white p-4">
                <h1 className="text-6xl font-semibold">E-commerce</h1>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container h-screen bg-neutral-500"></section>
      <section className="container h-screen">test</section>
    </div>
  );
}
