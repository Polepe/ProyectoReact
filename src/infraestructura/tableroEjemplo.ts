import type { Column } from "../dominio/tipos";

export const columns: Column[] = [
  {
    name: "Por hacer",
    cards: [
      {
        title: "Diseñar el logo",
        identifier: "TAB-1",
        priority: "alta",
        dueDate: "2026-11-25",
      },
      {
        title: "Diseñar login",
        identifier: "TAB-2",
        priority: "media",
        dueDate: "2026-11-28",
      },
      {
        title: "Diseñar landing page",
        identifier: "TAB-3",
        priority: "baja",
        dueDate: "2026-11-28",
      },
    ],
  },

  {
    name: "En curso",
    cards: [
      {
        title: "Desarrollo actividad A1",
        identifier: "TAB-4",
        priority: "alta",
        dueDate: "2026-11-30",
      },
      {
        title: "Desarrollo actividad A2",
        identifier: "TAB-5",
        priority: "media",
        dueDate: "2026-11-30",
      },
    ],
  },

  {
    name: "Hecho",
    cards: [
      {
        title: "Infraestructura",
        identifier: "TAB-6",
        priority: "alta",
        dueDate: "2026-12-01",
      },
    ],
  },
];
