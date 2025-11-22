import { KanbanBoard } from "@/components/kanban-board";

export default function Home() {
  return (
    <main className="container mx-auto p-4 md:p-8 min-h-screen flex flex-col">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight mb-2 bg-gradient-to-r from-blue-400 to-purple-600 text-transparent bg-clip-text">
          Task Master
        </h1>
        <p className="text-muted-foreground">
          Manage your tasks with style and efficiency
        </p>
      </header>
      <div className="flex-1">
        <KanbanBoard />
      </div>
    </main>
  );
}
