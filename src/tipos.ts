export type Card = {
  title: string;
  identifier: string;
  priority: string;
  dueDate: string;
};

export type Column = {
  name: string;
  cards: Card[];
};
