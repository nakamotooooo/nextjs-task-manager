"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Todo } from "@/types";
import { GripVertical, Trash2, ArrowLeft, ArrowRight, CheckCircle2, Timer } from "lucide-react";

interface TodoCardProps {
    todo: Todo;
    moveTodo: (id: string, direction: "left" | "right") => void;
    deleteTodo: (id: string) => void;
}

export function TodoCard({ todo, moveTodo, deleteTodo }: TodoCardProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: todo.id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    const isCompleted = todo.column === "completed";
    const isInProgress = todo.column === "in-progress";

    return (
        <div ref={setNodeRef} style={style} className="mb-3">
            <Card
                className={`
          backdrop-blur-sm transition-all group relative overflow-hidden
          ${isCompleted
                        ? "bg-green-500/10 border-green-500/20 hover:border-green-500/40"
                        : isInProgress
                            ? "bg-blue-500/10 border-blue-500/20 hover:border-blue-500/40"
                            : "bg-card/50 border-primary/10 hover:border-primary/30"
                    }
        `}
            >
                <CardContent className="p-4 flex items-center gap-3">
                    <div
                        {...attributes}
                        {...listeners}
                        className={`
              cursor-grab active:cursor-grabbing transition-colors
              ${isCompleted
                                ? "text-green-500"
                                : isInProgress
                                    ? "text-blue-500"
                                    : "text-muted-foreground hover:text-primary"
                            }
            `}
                    >
                        {isCompleted ? (
                            <CheckCircle2 size={20} />
                        ) : isInProgress ? (
                            <Timer size={20} />
                        ) : (
                            <GripVertical size={20} />
                        )}
                    </div>

                    <div className="flex-1">
                        <p
                            className={`
                text-sm font-medium leading-none mb-1 
                ${isCompleted
                                    ? "text-green-100 line-through decoration-green-500/50"
                                    : isInProgress
                                        ? "text-blue-100"
                                        : ""
                                }
              `}
                        >
                            {todo.content}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            {todo.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                    </div>

                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        {todo.column !== "todo" && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => moveTodo(todo.id, "left")}
                            >
                                <ArrowLeft size={14} />
                            </Button>
                        )}

                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                            onClick={() => deleteTodo(todo.id)}
                        >
                            <Trash2 size={14} />
                        </Button>

                        {todo.column !== "completed" && (
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-7 w-7"
                                onClick={() => moveTodo(todo.id, "right")}
                            >
                                <ArrowRight size={14} />
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
