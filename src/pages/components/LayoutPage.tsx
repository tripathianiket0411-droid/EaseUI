import ComponentDemo from "@/pages/ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const LayoutPage = () => {
  const basicCode = `<div className="min-h-screen flex flex-col">
  <header className="bg-gray-900 text-white p-4">
    Header
  </header>

  <main className="flex-1 p-6">
    Main Content
  </main>

  <footer className="bg-gray-100 p-4 text-center">
    Footer
  </footer>
</div>`;

  const sidebarCode = `<div className="min-h-[400px] flex">
  <aside className="w-56 bg-gray-900 p-6 text-white">
    <h2 className="font-semibold mb-4">Sidebar</h2>

    <nav className="space-y-3 text-gray-300">
      <p>Dashboard</p>
      <p>Profile</p>
      <p>Settings</p>
    </nav>
  </aside>

  <main className="flex-1 p-6 bg-gray-50">
    <h2 className="text-2xl font-semibold">
      Main Content
    </h2>

    <p className="mt-2 text-gray-600">
      Content area of the layout.
    </p>
  </main>
</div>`;

  const dashboardCode = `<div className="min-h-[400px] bg-gray-50">
  <header className="bg-white border-b p-4">
    <h1 className="text-xl font-semibold">
      Dashboard
    </h1>
  </header>

  <div className="flex">
    <aside className="w-52 bg-gray-900 text-white p-5 min-h-[320px]">
      Sidebar
    </aside>

    <main className="flex-1 p-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-lg shadow-sm">
          Users
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm">
          Orders
        </div>

        <div className="bg-white p-5 rounded-lg shadow-sm">
          Revenue
        </div>
      </div>
    </main>
  </div>
</div>`;

  const propsData = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "undefined",
      description: "Content rendered inside the layout",
    },
    {
      prop: "className",
      type: "string",
      default: "undefined",
      description: "Additional CSS classes for customization",
    },
    {
      prop: "header",
      type: "React.ReactNode",
      default: "undefined",
      description: "Optional header content",
    },
    {
      prop: "sidebar",
      type: "React.ReactNode",
      default: "undefined",
      description: "Optional sidebar content",
    },
    {
      prop: "footer",
      type: "React.ReactNode",
      default: "undefined",
      description: "Optional footer content",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">
          Layout
        </h1>

        <p className="text-gray-600 text-lg">
          A flexible layout component for organizing headers, sidebars,
          main content, and footers in a consistent structure.
        </p>
      </div>

      {/* Examples */}
      <section className="space-y-4 flex flex-col gap-10">
        <h2 className="text-2xl font-semibold">
          Examples
        </h2>

        {/* Basic Layout */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">
            Basic Layout
          </h3>

          <ComponentDemo code={basicCode}>
            <div className="w-full min-h-[350px] flex flex-col rounded-xl overflow-hidden border border-gray-200">
              <header className="bg-gray-900 text-white p-5">
                <h2 className="font-semibold">
                  Header
                </h2>
              </header>

              <main className="flex-1 p-8 bg-white flex items-center justify-center">
                <div className="text-center">
                  <h2 className="text-2xl font-semibold">
                    Main Content
                  </h2>

                  <p className="mt-2 text-gray-500">
                    Your content goes here.
                  </p>
                </div>
              </main>

              <footer className="bg-gray-100 p-4 text-center text-gray-600">
                Footer
              </footer>
            </div>
          </ComponentDemo>
        </div>

        {/* Sidebar Layout */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">
            Sidebar Layout
          </h3>

          <ComponentDemo code={sidebarCode}>
            <div className="w-full min-h-[350px] flex rounded-xl overflow-hidden border border-gray-200">
              <aside className="w-48 shrink-0 bg-gray-900 p-5 text-white">
                <h2 className="font-semibold mb-5">
                  Sidebar
                </h2>

                <nav className="space-y-3 text-sm text-gray-300">
                  <p className="cursor-pointer hover:text-white">
                    Dashboard
                  </p>

                  <p className="cursor-pointer hover:text-white">
                    Profile
                  </p>

                  <p className="cursor-pointer hover:text-white">
                    Settings
                  </p>
                </nav>
              </aside>

              <main className="flex-1 p-6 bg-gray-50">
                <h2 className="text-2xl font-semibold">
                  Main Content
                </h2>

                <p className="mt-2 text-gray-600">
                  Content area of the layout.
                </p>
              </main>
            </div>
          </ComponentDemo>
        </div>

        {/* Dashboard Layout */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">
            Dashboard Layout
          </h3>

          <ComponentDemo code={dashboardCode}>
            <div className="w-full min-h-[400px] bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
              <header className="bg-white border-b p-5">
                <h1 className="text-xl font-semibold">
                  Dashboard
                </h1>
              </header>

              <div className="flex">
                <aside className="w-44 shrink-0 bg-gray-900 text-white p-5 min-h-[300px]">
                  <h2 className="font-semibold">
                    Sidebar
                  </h2>

                  <div className="mt-5 space-y-3 text-sm text-gray-300">
                    <p>Overview</p>
                    <p>Users</p>
                    <p>Analytics</p>
                  </div>
                </aside>

                <main className="flex-1 p-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white p-5 rounded-lg shadow-sm">
                      <p className="text-sm text-gray-500">
                        Users
                      </p>

                      <p className="text-2xl font-bold mt-2">
                        1,240
                      </p>
                    </div>

                    <div className="bg-white p-5 rounded-lg shadow-sm">
                      <p className="text-sm text-gray-500">
                        Orders
                      </p>

                      <p className="text-2xl font-bold mt-2">
                        856
                      </p>
                    </div>

                    <div className="bg-white p-5 rounded-lg shadow-sm">
                      <p className="text-sm text-gray-500">
                        Revenue
                      </p>

                      <p className="text-2xl font-bold mt-2">
                        $12.4K
                      </p>
                    </div>
                  </div>
                </main>
              </div>
            </div>
          </ComponentDemo>
        </div>
      </section>

      {/* API Reference */}
      <section className="space-y-2">
        <h2 className="text-2xl font-semibold">
          API Reference
        </h2>

        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default LayoutPage;