export type ColumnId = "pending" | "inProgress" | "completed";

export interface KanbanCardData {
  id: string;
  title: string;
  description: string;
  status: ColumnId;
}

export interface CardDraft {
  title: string;
  description: string;
}

export interface ColumnConfig {
  id: ColumnId;
  title: string;
}
