"use client";

import { KanbanCardData } from "@/types/kanban";

interface CardProps {
  card: KanbanCardData;
  onMove: (cardId: string) => void;
  onEdit: (card: KanbanCardData) => void;
  onDelete: (cardId: string) => void;
  moveLabel: string | null;
}

export function Card({ card, onMove, onEdit, onDelete, moveLabel }: CardProps) {
  return (
    <article className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="text-base font-semibold text-gray-900">{card.title}</h3>
      <p className="mt-2 text-sm text-gray-600">{card.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {moveLabel && (
          <button
            type="button"
            onClick={() => onMove(card.id)}
            className="rounded border border-blue-300 bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700 hover:bg-blue-100"
          >
            {moveLabel}
          </button>
        )}
        <button
          type="button"
          onClick={() => onEdit(card)}
          className="rounded border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(card.id)}
          className="rounded border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
        >
          Delete
        </button>
      </div>
    </article>
  );
}
