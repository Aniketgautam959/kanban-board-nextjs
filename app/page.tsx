"use client";

import { useEffect, useMemo, useState } from "react";
import { Column } from "@/components/kanban/Column";
import { Modal } from "@/components/kanban/Modal";
import {
  CardDraft,
  ColumnConfig,
  ColumnId,
  KanbanCardData,
} from "@/types/kanban";

const STORAGE_KEY = "mini-kanban-cards";

const COLUMNS: ColumnConfig[] = [
  { id: "pending", title: "Pending" },
  { id: "inProgress", title: "In Progress" },
  { id: "completed", title: "Completed" },
];

const INITIAL_DRAFT: CardDraft = { title: "", description: "" };

export default function Home() {
  const [cards, setCards] = useState<KanbanCardData[]>(() => {
    if (typeof window === "undefined") {
      return [];
    }

    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }

    try {
      return JSON.parse(stored) as KanbanCardData[];
    } catch {
      return [];
    }
  });
  const [draft, setDraft] = useState<CardDraft>(INITIAL_DRAFT);
  const [editTarget, setEditTarget] = useState<KanbanCardData | null>(null);
  const [editDraft, setEditDraft] = useState<CardDraft>(INITIAL_DRAFT);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  }, [cards]);

  const groupedCards = useMemo(
    () => ({
      pending: cards.filter((card) => card.status === "pending"),
      inProgress: cards.filter((card) => card.status === "inProgress"),
      completed: cards.filter((card) => card.status === "completed"),
    }),
    [cards],
  );

  const handleCreateCard = () => {
    if (!draft.title.trim() || !draft.description.trim()) {
      return;
    }

    const newCard: KanbanCardData = {
      id: crypto.randomUUID(),
      title: draft.title.trim(),
      description: draft.description.trim(),
      status: "pending",
    };

    setCards((prev) => [newCard, ...prev]);
    setDraft(INITIAL_DRAFT);
  };

  const handleMoveCard = (cardId: string, fromStatus: ColumnId) => {
    const nextStatus: Record<ColumnId, ColumnId> = {
      pending: "inProgress",
      inProgress: "completed",
      completed: "completed",
    };

    setCards((prev) =>
      prev.map((card) =>
        card.id === cardId ? { ...card, status: nextStatus[fromStatus] } : card,
      ),
    );
  };

  const handleDeleteCard = (cardId: string) => {
    const confirmed = window.confirm("Are you sure you want to delete this card?");
    if (!confirmed) {
      return;
    }
    setCards((prev) => prev.filter((card) => card.id !== cardId));
  };

  const openEditModal = (card: KanbanCardData) => {
    setEditTarget(card);
    setEditDraft({
      title: card.title,
      description: card.description,
    });
  };

  const handleSaveEdit = () => {
    if (!editTarget || !editDraft.title.trim() || !editDraft.description.trim()) {
      return;
    }

    setCards((prev) =>
      prev.map((card) =>
        card.id === editTarget.id
          ? {
              ...card,
              title: editDraft.title.trim(),
              description: editDraft.description.trim(),
            }
          : card,
      ),
    );
    setEditTarget(null);
  };

  return (
    <main className="min-h-screen bg-white px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold text-gray-900">Mini Kanban Board</h1>
          <p className="mt-1 text-sm text-gray-600">
            A clean and simple board built with Next.js and TypeScript.
          </p>
        </header>

        <section className="mb-8 rounded-lg border border-gray-200 bg-gray-50 p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-700">
            Create Card
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            <input
              type="text"
              placeholder="Card title"
              value={draft.title}
              onChange={(event) =>
                setDraft((prev) => ({ ...prev, title: event.target.value }))
              }
              className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-500"
            />
            <input
              type="text"
              placeholder="Card description"
              value={draft.description}
              onChange={(event) =>
                setDraft((prev) => ({ ...prev, description: event.target.value }))
              }
              className="w-full rounded border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-500"
            />
          </div>
          <button
            type="button"
            onClick={handleCreateCard}
            className="mt-3 rounded border border-gray-800 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-black"
          >
            Add
          </button>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {COLUMNS.map((column) => (
            <Column
              key={column.id}
              id={column.id}
              title={column.title}
              cards={groupedCards[column.id]}
              onMove={handleMoveCard}
              onEdit={openEditModal}
              onDelete={handleDeleteCard}
            />
          ))}
        </section>
      </div>

      <Modal
        isOpen={Boolean(editTarget)}
        title="Edit Card"
        onClose={() => setEditTarget(null)}
      >
        <div className="space-y-3">
          <input
            type="text"
            value={editDraft.title}
            onChange={(event) =>
              setEditDraft((prev) => ({ ...prev, title: event.target.value }))
            }
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-500"
          />
          <textarea
            value={editDraft.description}
            onChange={(event) =>
              setEditDraft((prev) => ({ ...prev, description: event.target.value }))
            }
            rows={4}
            className="w-full rounded border border-gray-300 px-3 py-2 text-sm text-gray-900 outline-none focus:border-gray-500"
          />
          <button
            type="button"
            onClick={handleSaveEdit}
            className="rounded border border-gray-800 bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-black"
          >
            Save Changes
          </button>
        </div>
      </Modal>
    </main>
  );
}
