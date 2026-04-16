"use client";

import { Card } from "@/components/kanban/Card";
import { ColumnId, KanbanCardData } from "@/types/kanban";

interface ColumnProps {
  id: ColumnId;
  title: string;
  cards: KanbanCardData[];
  onMove: (cardId: string, fromStatus: ColumnId) => void;
  onEdit: (card: KanbanCardData) => void;
  onDelete: (cardId: string) => void;
}

const MOVE_LABELS: Record<ColumnId, string | null> = {
  pending: "Move to In Progress",
  inProgress: "Move to Completed",
  completed: null,
};

export function Column({ id, title, cards, onMove, onEdit, onDelete }: ColumnProps) {
  return (
    <section className="rounded-lg border border-gray-200 bg-gray-50 p-4">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-700">
          {title}
        </h2>
        <span className="rounded bg-white px-2 py-1 text-xs text-gray-600">
          {cards.length}
        </span>
      </div>

      <div className="space-y-3">
        {cards.length === 0 && (
          <div className="rounded border border-dashed border-gray-300 bg-white p-4 text-sm text-gray-500">
            No cards yet.
          </div>
        )}

        {cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onMove={(cardId) => onMove(cardId, id)}
            onEdit={onEdit}
            onDelete={onDelete}
            moveLabel={MOVE_LABELS[id]}
          />
        ))}
      </div>
    </section>
  );
}
