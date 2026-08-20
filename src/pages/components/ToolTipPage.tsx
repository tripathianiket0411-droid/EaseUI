import ComponentDemo from "@/pages/ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import ToolTip from "@/components/ToolTip/ToolTip";

const ToolTipPage = () => {
  const basicCode = `<ToolTip text="This is a tooltip">
  <button className="px-4 py-2 bg-black text-white rounded-lg">
    Hover Me
  </button>
</ToolTip>`;

  const examplesCode = `<div className="flex gap-6">
  <ToolTip text="Edit">
    <button className="px-4 py-2 bg-gray-900 text-white rounded-lg">
      Edit
    </button>
  </ToolTip>

  <ToolTip text="Delete">
    <button className="px-4 py-2 bg-red-500 text-white rounded-lg">
      Delete
    </button>
  </ToolTip>

  <ToolTip text="Settings">
    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg">
      Settings
    </button>
  </ToolTip>
</div>`;

  const positionsCode = `<div className="flex items-center justify-center gap-16 py-16">
  <ToolTip text="Top Tooltip" position="top">
    <button className="px-4 py-2 bg-black text-white rounded-lg">
      Top
    </button>
  </ToolTip>

  <ToolTip text="Bottom Tooltip" position="bottom">
    <button className="px-4 py-2 bg-blue-500 text-white rounded-lg">
      Bottom
    </button>
  </ToolTip>

  <ToolTip text="Left Tooltip" position="left">
    <button className="px-4 py-2 bg-green-500 text-white rounded-lg">
      Left
    </button>
  </ToolTip>

  <ToolTip text="Right Tooltip" position="right">
    <button className="px-4 py-2 bg-purple-500 text-white rounded-lg">
      Right
    </button>
  </ToolTip>
</div>`;

  const iconCode = `<div className="flex items-center gap-6">
  <ToolTip text="Edit Profile">
    <button className="p-3 rounded-full bg-gray-900 text-white">
      ✏️
    </button>
  </ToolTip>

  <ToolTip text="Delete Item">
    <button className="p-3 rounded-full bg-red-500 text-white">
      🗑️
    </button>
  </ToolTip>

  <ToolTip text="Settings">
    <button className="p-3 rounded-full bg-blue-500 text-white">
      ⚙️
    </button>
  </ToolTip>

  <ToolTip text="Notifications">
    <button className="p-3 rounded-full bg-purple-500 text-white">
      🔔
    </button>
  </ToolTip>
</div>`;

  const propsData = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "undefined",
      description: "Element over which the tooltip should appear",
    },
    {
      prop: "text",
      type: "string",
      default: "undefined",
      description: "Text displayed inside the tooltip",
    },
    {
      prop: "position",
      type: '"top" | "bottom" | "left" | "right"',
      default: '"top"',
      description: "Controls the position of the tooltip",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-12 overflow-x-hidden">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">Tooltip</h1>

        <p className="text-gray-600 text-lg">
          Tooltip component that displays helpful information when the user
          hovers over an element.
        </p>
      </div>

      {/* Examples */}
      <section className="space-y-4 flex flex-col gap-10">
        <h2 className="text-2xl font-semibold">Examples</h2>

        {/* Basic Tooltip */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Basic Tooltip</h3>

          <ComponentDemo code={basicCode}>
            <ToolTip text="This is a tooltip">
              <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
                Hover Me
              </button>
            </ToolTip>
          </ComponentDemo>
        </div>

        {/* Multiple Tooltips */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Multiple Tooltips</h3>

          <ComponentDemo code={examplesCode}>
            <div className="flex gap-6">
              <ToolTip text="Edit">
                <button className="px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition">
                  Edit
                </button>
              </ToolTip>

              <ToolTip text="Delete">
                <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
                  Delete
                </button>
              </ToolTip>

              <ToolTip text="Settings">
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                  Settings
                </button>
              </ToolTip>
            </div>
          </ComponentDemo>
        </div>

        {/* Positions */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Tooltip Positions</h3>

          <ComponentDemo code={positionsCode}>
            <div className="flex flex-wrap items-center justify-center gap-12 py-16">
              {" "}
              <ToolTip text="Top Tooltip" position="top">
                <button className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition">
                  Top
                </button>
              </ToolTip>
              <ToolTip text="Bottom Tooltip" position="bottom">
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">
                  Bottom
                </button>
              </ToolTip>
              <ToolTip text="Left Tooltip" position="left">
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition">
                  Left
                </button>
              </ToolTip>
              <ToolTip text="Right Tooltip" position="right">
                <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition">
                  Right
                </button>
              </ToolTip>
            </div>
          </ComponentDemo>
        </div>

        {/* Icon Tooltips */}
        <div className="space-y-2">
          <h3 className="text-lg font-medium">Icon Tooltips</h3>

          <ComponentDemo code={positionsCode}>
            <div className="flex items-center justify-center gap-12 py-16">
              <ToolTip text="Top Tooltip" position="top">
                <button className="px-4 py-2 bg-black text-white rounded-lg">
                  Top
                </button>
              </ToolTip>

              <ToolTip text="Bottom Tooltip" position="bottom">
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg">
                  Bottom
                </button>
              </ToolTip>

              <ToolTip text="Left Tooltip" position="left">
                <button className="px-4 py-2 bg-green-500 text-white rounded-lg">
                  Left
                </button>
              </ToolTip>

              <ToolTip text="Right Tooltip" position="right">
                <button className="px-4 py-2 bg-purple-500 text-white rounded-lg">
                  Right
                </button>
              </ToolTip>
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

export default ToolTipPage;
