import ComponentDemo from "@/pages/ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const CarosoulPage = () => {
  const basicCode = `<div className="w-full max-w-xl overflow-hidden rounded-xl">
  <div className="flex">
    <div className="min-w-full bg-gray-900 p-10 text-center text-white">
      Slide 1
    </div>

    <div className="min-w-full bg-blue-600 p-10 text-center text-white">
      Slide 2
    </div>

    <div className="min-w-full bg-purple-600 p-10 text-center text-white">
      Slide 3
    </div>
  </div>
</div>`;

  const cardsCode = `<div className="grid grid-cols-1 gap-6 md:grid-cols-3">
  <div className="rounded-xl bg-gray-900 p-6 text-white">
    <h3 className="text-xl font-semibold">Card 1</h3>
    <p className="mt-2 text-gray-300">
      First carousel item
    </p>
  </div>

  <div className="rounded-xl bg-blue-600 p-6 text-white">
    <h3 className="text-xl font-semibold">Card 2</h3>
    <p className="mt-2 text-blue-100">
      Second carousel item
    </p>
  </div>

  <div className="rounded-xl bg-purple-600 p-6 text-white">
    <h3 className="text-xl font-semibold">Card 3</h3>
    <p className="mt-2 text-purple-100">
      Third carousel item
    </p>
  </div>
</div>`;

  const propsData = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "undefined",
      description: "Content or slides displayed inside the carousel",
    },
    {
      prop: "autoplay",
      type: "boolean",
      default: "false",
      description: "Automatically moves to the next slide",
    },
    {
      prop: "interval",
      type: "number",
      default: "3000",
      description: "Time in milliseconds between automatic slides",
    },
    {
      prop: "showControls",
      type: "boolean",
      default: "true",
      description: "Controls whether navigation buttons are displayed",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Carousel</h1>

        <p className="text-gray-600 text-lg">
          A carousel component for displaying multiple pieces of content,
          images, or cards in a horizontal sliding layout.
        </p>
      </div>

      {/* Examples */}
      <section className="space-y-4 flex flex-col gap-10">
        <h2 className="text-2xl font-semibold">Examples</h2>

        {/* Basic Carousel */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Basic Carousel</h3>

          <ComponentDemo code={basicCode}>
            <div className="w-full max-w-xl overflow-hidden rounded-xl shadow-md">
              <div className="flex">
                <div className="min-w-full bg-gray-900 p-12 text-center text-white">
                  <h3 className="text-2xl font-bold">Slide 1</h3>
                  <p className="mt-2 text-gray-300">
                    Welcome to the carousel
                  </p>
                </div>

                <div className="min-w-full bg-blue-600 p-12 text-center text-white">
                  <h3 className="text-2xl font-bold">Slide 2</h3>
                  <p className="mt-2 text-blue-100">
                    Another beautiful slide
                  </p>
                </div>

                <div className="min-w-full bg-purple-600 p-12 text-center text-white">
                  <h3 className="text-2xl font-bold">Slide 3</h3>
                  <p className="mt-2 text-purple-100">
                    Final carousel slide
                  </p>
                </div>
              </div>
            </div>
          </ComponentDemo>
        </div>

        {/* Cards */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Card Carousel</h3>

          <ComponentDemo code={cardsCode}>
            <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-xl bg-gray-900 p-6 text-white shadow-md">
                <h3 className="text-xl font-semibold">Card 1</h3>
                <p className="mt-2 text-gray-300">
                  First carousel item
                </p>
              </div>

              <div className="rounded-xl bg-blue-600 p-6 text-white shadow-md">
                <h3 className="text-xl font-semibold">Card 2</h3>
                <p className="mt-2 text-blue-100">
                  Second carousel item
                </p>
              </div>

              <div className="rounded-xl bg-purple-600 p-6 text-white shadow-md">
                <h3 className="text-xl font-semibold">Card 3</h3>
                <p className="mt-2 text-purple-100">
                  Third carousel item
                </p>
              </div>
            </div>
          </ComponentDemo>
        </div>

        {/* Navigation */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Navigation Controls</h3>

          <ComponentDemo
            code={`<div className="flex items-center justify-center gap-4">
  <button className="rounded-full bg-gray-900 px-4 py-2 text-white">
    ←
  </button>

  <span className="text-sm text-gray-600">
    1 / 3
  </span>

  <button className="rounded-full bg-gray-900 px-4 py-2 text-white">
    →
  </button>
</div>`}
          >
            <div className="flex items-center justify-center gap-4">
              <button className="rounded-full bg-gray-900 px-4 py-2 text-white transition hover:bg-gray-700">
                ←
              </button>

              <span className="text-sm font-medium text-gray-600">
                1 / 3
              </span>

              <button className="rounded-full bg-gray-900 px-4 py-2 text-white transition hover:bg-gray-700">
                →
              </button>
            </div>
          </ComponentDemo>
        </div>
      </section>

      {/* API Reference */}
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">API Reference</h2>

        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default CarosoulPage;