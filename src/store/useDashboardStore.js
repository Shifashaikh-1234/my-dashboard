import { create } from "zustand";
import { initialData } from "../data/dashboardData";

const allAvailableWidgets = [
  { id: "w1", title: "Cloud Accounts", type: "pie" },
  { id: "w2", title: "Cloud Account Risk Assessment", type: "pie" },
  { id: "w3", title: "Top 5 Namespace Specific Alerts", type: "bar" },
  { id: "w4", title: "Workload Alerts", type: "bar" },
  { id: "w5", title: "Image Risk Assessment", type: "pie" },
  { id: "w6", title: "Image Security Issues", type: "bar" }
];

const useDashboardStore = create((set) => ({
  categories: initialData,
  searchQuery: "",
  modalOpen: false,

  setSearch: (query) => set({ searchQuery: query }),
  toggleModal: () => set((state) => ({ modalOpen: !state.modalOpen })),

  addWidget: (categoryId, widget) =>
    set((state) => ({
      categories: state.categories.map((cat) =>
        cat.id === categoryId
          ? { ...cat, widgets: [...cat.widgets, widget] }
          : cat
      )
    })),

  removeWidget: (categoryId, widgetId) =>
    set((state) => ({
      categories: state.categories.map((cat) =>
        cat.id === categoryId
          ? {
              ...cat,
              widgets: cat.widgets.filter((w) => w.id !== widgetId)
            }
          : cat
      )
    })),

  getAllWidgets: () => allAvailableWidgets
}));

export default useDashboardStore;
