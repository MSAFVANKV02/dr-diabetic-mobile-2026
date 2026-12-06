import { deepSearch } from "@/utils/search/deepSearchFn";
import { create } from "zustand";

type DateRange = {
  startDate?: string | Date | null;
  endDate?: string | Date | null;
};

export type SearchStoreFilters = Record<string, any>;

interface SearchStore<T> {
  searchQuery: string;
  dateRange: DateRange | null;
  filters: SearchStoreFilters;
  pageSize: number;

  setPageSize: (size: number) => void;

  setSearch: (value: string) => void;
  setDate: (range: DateRange | null) => void;
  setFilter: (key: string, value: any) => void;
  resetFilters: (resetPageSize?: number) => void;

  hasActiveFilters: () => boolean;

  getFilteredData: (params: {
    data: T[];
    dateKey: keyof T;
    searchKeys?: (keyof T)[];
  }) => T[];
}

export const useSearchStore = create<SearchStore<any>>((set, get) => ({
  searchQuery: "",
  dateRange: null,
  filters: {},
  pageSize: 30,
  resetPageSize: 30,
  setPageSize: (size) => set({ pageSize: size }),

  setSearch: (value) => set({ searchQuery: value.toLowerCase() }),

  setDate: (range) => set({ dateRange: range }),

  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
    })),

  resetFilters: (resetPageSize) =>
    set({
      searchQuery: "",
      dateRange: null,
      filters: {},
      pageSize: resetPageSize || 30,
    }),

  hasActiveFilters: () => {
    const { searchQuery, dateRange, filters } = get();

    const hasSearch = searchQuery.trim().length > 0;
    const hasDate = !!dateRange?.startDate || !!dateRange?.endDate;
    const hasFilters = Object.values(filters).some(
      (v) => v !== null && v !== undefined && v !== "",
    );

    return hasSearch || hasDate || hasFilters;
  },

  getFilteredData: ({ data, dateKey, searchKeys }) => {
    const { searchQuery, dateRange, filters } = get();

    let filtered = data;

    // 🔍 search
    if (searchQuery.trim()) {
      filtered = filtered.filter((item) =>
        deepSearch(item, searchQuery, searchKeys),
      );
    }

    // 📅 date
    // if (dateRange?.startDate && dateRange?.endDate) {
    //   const from = new Date(dateRange.startDate);
    //   const to = new Date(dateRange.endDate);

    //   filtered = filtered.filter((item) => {
    //     const raw = item[dateKey];
    //     if (!raw) return false;
    //     const d = new Date(raw);
    //     return d >= from && d <= to;
    //   });
    // }
    // 📅 date
    // if (dateRange?.startDate && dateRange?.endDate) {
    //   const from = new Date(dateRange.startDate);
    //   const to = new Date(dateRange.endDate);

    //   // ✅ full day range
    //   from.setHours(0, 0, 0, 0);
    //   to.setHours(23, 59, 59, 999);

    //   filtered = filtered.filter((item) => {
    //     const raw = item[dateKey];

    //     if (!raw) return false;

    //     const d = new Date(Number(raw));

    //     return d >= from && d <= to;
    //   });
    // }
    // 📅 date
    if (dateRange?.startDate && dateRange?.endDate) {
      const from = new Date(dateRange.startDate);
      const to = new Date(dateRange.endDate);

      // ✅ full day range
      from.setHours(0, 0, 0, 0);
      to.setHours(23, 59, 59, 999);

      filtered = filtered.filter((item) => {
        const raw = item[dateKey];

        if (!raw) return false;

        const d = new Date(raw);

        if (isNaN(d.getTime())) return false;

        return d >= from && d <= to;
      });
    }

    // 🎯 filters
    // Object.entries(filters).forEach(([key, value]) => {
    //   if (value === null || value === undefined || value === "") return;

    //   filtered = filtered.filter((item) => {
    //     const itemValue = String(item[key] ?? "").toLowerCase();

    //     if (Array.isArray(value)) {
    //       return value.map((v) => String(v).toLowerCase()).includes(itemValue);
    //     }

    //     return itemValue === String(value).toLowerCase();
    //   });
    // });
    // 🎯 filters
    Object.entries(filters).forEach(([key, value]) => {
      // ✅ Ignore non-field control filters such as 'sortBy'
      if (key === "sortBy") return;
      if (value === null || value === undefined || value === "") return;

      filtered = filtered.filter((item) => {
        const itemValue = String(item[key] ?? "").toLowerCase();

        if (Array.isArray(value)) {
          return value.map((v) => String(v).toLowerCase()).includes(itemValue);
        }

        return itemValue === String(value).toLowerCase();
      });
    });

    return filtered;
  },
}));
