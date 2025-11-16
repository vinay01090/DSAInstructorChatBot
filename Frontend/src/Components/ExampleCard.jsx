export default function ExampleCard({ title, subtitle }) {
  return (
    <div className="p-4 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 transition-colors cursor-pointer">
      <div className="font-medium mb-1 text-gray-100">{title}</div>
      <div className="text-gray-400">{subtitle}</div>
    </div>
  );
}
