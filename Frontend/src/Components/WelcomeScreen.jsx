import ExampleCard from "./ExampleCard";

export default function WelcomeScreen() {
  const examples = [
    {
      title: "Explain Binary Search",
      subtitle: "with time complexity analysis",
    },
    { title: "Dynamic Programming", subtitle: "common patterns and examples" },
    { title: "Graph Algorithms", subtitle: "DFS, BFS, and shortest paths" },
    { title: "Array Problems", subtitle: "sliding window and two pointers" },
  ];

  return (
    <div className="flex items-center justify-center h-full">
      <div className="text-center max-w-2xl px-4">
        <h1 className="text-4xl font-semibold mb-8 text-gray-100">
          DSA Instructor
        </h1>
        <div className="grid grid-cols-2 gap-4 text-sm">
          {examples.map((example, i) => (
            <ExampleCard
              key={i}
              title={example.title}
              subtitle={example.subtitle}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
