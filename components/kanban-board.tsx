"use client";

import { useState } from "react";
import {
    DndContext,
    DragOverlay,
    closestCorners,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragStartEvent,
    DragOverEvent,
    DragEndEvent,
} from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { Column, Todo, ColumnId } from "@/types";
import { KanbanColumn } from "./kanban-column";
import { TodoCard } from "./todo-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const COLUMNS: Column[] = [
    { id: "todo", title: "To Do" },
    { id: "in-progress", title: "In Progress" },
    { id: "completed", title: "Completed" },
];

export function KanbanBoard() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [inputValue, setInputValue] = useState("");
    const [activeId, setActiveId] = useState<string | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const addTodo = () => {
        if (!inputValue.trim()) return;
        const newTodo: Todo = {
            id: crypto.randomUUID(),
            content: inputValue,
            column: "todo",
            createdAt: new Date(),
        };
        setTodos([...todos, newTodo]);
        setInputValue("");
    };

    const deleteTodo = (id: string) => {
        setTodos(todos.filter((t) => t.id !== id));
    };

    const moveTodo = (id: string, direction: "left" | "right") => {
        const todo = todos.find((t) => t.id === id);
        if (!todo) return;

        const columnOrder: ColumnId[] = ["todo", "in-progress", "completed"];
        const currentIndex = columnOrder.indexOf(todo.column);
        const nextIndex = direction === "right" ? currentIndex + 1 : currentIndex - 1;

        if (nextIndex >= 0 && nextIndex < columnOrder.length) {
            const newColumn = columnOrder[nextIndex];
            setTodos(
                todos.map((t) => (t.id === id ? { ...t, column: newColumn } : t))
            );
        }
    };

    const handleDragStart = (event: DragStartEvent) => {
        setActiveId(event.active.id as string);
    };

    const handleDragOver = (event: DragOverEvent) => {
        const { active, over } = event;
        if (!over) return;

        const activeId = active.id as string;
        const overId = over.id as string;

        if (activeId === overId) return;

        const isActiveTask = active.data.current?.type === "Task";
        const isOverTask = over.data.current?.type === "Task";

        if (!isActiveTask) return;

        // Implemented in DragEnd for simplicity in this specific setup, 
        // but for complex sorting across columns, DragOver logic is usually needed.
        // Here we rely on DragEnd to update the column if dropped on a column container.
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveId(null);

        if (!over) return;

        const activeId = active.id as string;
        const overId = over.id as string;

        const activeTodo = todos.find((t) => t.id === activeId);
        if (!activeTodo) return;

        // Dropped over a column
        if (COLUMNS.some((c) => c.id === overId)) {
            if (activeTodo.column !== overId) {
                setTodos((items) =>
                    items.map((t) =>
                        t.id === activeId ? { ...t, column: overId as ColumnId } : t
                    )
                );
            }
            return;
        }

        // Dropped over another item
        const overTodo = todos.find((t) => t.id === overId);
        if (overTodo) {
            if (activeTodo.column !== overTodo.column) {
                setTodos((items) =>
                    items.map((t) =>
                        t.id === activeId ? { ...t, column: overTodo.column } : t
                    )
                );
            } else {
                const oldIndex = todos.findIndex((t) => t.id === activeId);
                const newIndex = todos.findIndex((t) => t.id === overId);
                setTodos((items) => arrayMove(items, oldIndex, newIndex));
            }
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex gap-4 max-w-md mx-auto w-full">
                <Input
                    placeholder="Add a new todo..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addTodo()}
                    className="bg-card/50 backdrop-blur-sm"
                />
                <Button onClick={addTodo}>
                    <Plus className="mr-2 h-4 w-4" /> Add
                </Button>
            </div>

            <DndContext
                sensors={sensors}
                collisionDetection={closestCorners}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                    {COLUMNS.map((col) => (
                        <KanbanColumn
                            key={col.id}
                            column={col}
                            todos={todos.filter((t) => t.column === col.id)}
                            moveTodo={moveTodo}
                            deleteTodo={deleteTodo}
                        />
                    ))}
                </div>
                <DragOverlay>
                    {activeId ? (
                        <TodoCard
                            todo={todos.find((t) => t.id === activeId)!}
                            moveTodo={() => { }}
                            deleteTodo={() => { }}
                        />
                    ) : null}
                </DragOverlay>
            </DndContext>
        </div>
    );
}
