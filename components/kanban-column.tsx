"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Column, Todo } from "@/types";
import { TodoCard } from "./todo-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface KanbanColumnProps {
    column: Column;
    todos: Todo[];
    moveTodo: (id: string, direction: "left" | "right") => void;
    deleteTodo: (id: string) => void;
}

export function KanbanColumn({ column, todos, moveTodo, deleteTodo }: KanbanColumnProps) {
    const { setNodeRef } = useDroppable({
        id: column.id,
    });

    return (
        <Card className="h-full bg-card/30 backdrop-blur-md border-primary/10 flex flex-col">
            <CardHeader className="pb-3">
                <CardTitle className="flex items-center justify-between text-lg font-semibold tracking-tight">
                    {column.title}
                    <Badge variant="secondary" className="ml-2">
                        {todos.length}
                    </Badge>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex-1 p-2 bg-secondary/20 rounded-b-lg min-h-[250px]">
                <div ref={setNodeRef} className="h-full space-y-3">
                    <SortableContext items={todos.map((t) => t.id)} strategy={verticalListSortingStrategy}>
                        {todos.map((todo) => (
                            <TodoCard
                                key={todo.id}
                                todo={todo}
                                moveTodo={moveTodo}
                                deleteTodo={deleteTodo}
                            />
                        ))}
                    </SortableContext>
                    {todos.length === 0 && (
                        <div className="h-full flex items-center justify-center text-muted-foreground/50 text-sm border-2 border-dashed border-muted-foreground/20 rounded-lg py-8">
                            Drop items here
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
