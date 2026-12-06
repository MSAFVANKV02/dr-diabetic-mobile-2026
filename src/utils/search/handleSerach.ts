import { useMemo, useState } from "react";
import { deepSearch } from "./deepSearchFn";

type DateRange = {
  startDate?: string | Date | null;
  endDate?: string | Date | null;
};

interface UseSearchOptions<T> {
  data: T[];
  dateKey?: keyof T; // 👈 reusable date field
  searchKeys?: (keyof T)[]; // 👈 optional specific keys
}

interface UseSearchOptions<T> {
  data: T[];
  dateKey?: keyof T;
  searchKeys?: (keyof T)[];
}

type Filters = Record<string, any>;

interface UseSearchOptions<T> {
  data: T[];
  dateKey?: keyof T;
  searchKeys?: (keyof T)[];
}

export function useSearchFn<T extends Record<string, any>>({
  data,
  dateKey = "createdAt" as keyof T,
  searchKeys,
}: UseSearchOptions<T>) {
  const [searchQuery, setSearchQuery] = useState("");
  const [dateRange, setDateRange] = useState<DateRange | null>(null);
  const [filters, setFilters] = useState<Filters>({}); // ✅ ONE STATE

  const filteredData = useMemo(() => {
    let filtered = data;

    // 🔍 text search
    if (searchQuery.trim()) {
      filtered = filtered.filter((item) =>
        deepSearch(item, searchQuery, searchKeys),
      );
    }

    // 📅 date filter
    if (dateRange?.startDate && dateRange?.endDate) {
      const from = new Date(dateRange.startDate);
      const to = new Date(dateRange.endDate);

      filtered = filtered.filter((item) => {
        const raw = item[dateKey];
        if (!raw) return false;
        const d = new Date(raw);
        return d >= from && d <= to;
      });
    }

    // 🎯 dynamic exact filters (country, owner, status, etc.) this function only handles single item for filter
    // Object.entries(filters).forEach(([key, value]) => {
    //   if (!value) return;

    //   filtered = filtered.filter(
    //     (item) =>
    //       String(item[key] ?? "").toLowerCase() === String(value).toLowerCase(),
    //   );
    // });
    Object.entries(filters).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") return;

      filtered = filtered.filter((item) => {
        const itemValue = String(item[key] ?? "").toLowerCase();

        // ✅ MULTI SELECT SUPPORT
        if (Array.isArray(value)) {
          return value.map((v) => String(v).toLowerCase()).includes(itemValue);
        }

        // ✅ SINGLE VALUE (existing behavior)
        return itemValue === String(value).toLowerCase();
      });
    });

    return filtered;
  }, [data, searchQuery, dateRange, filters, dateKey, searchKeys]);

  // 🔍 search setter
  const setSearch = (value: string) => {
    setSearchQuery(value.toLowerCase());
  };

  // 📅 date setter
  const setDate = (range: DateRange | null) => {
    setDateRange(range);
  };

  // 🎯 generic filter setter
  const setFilter = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const hasActiveFilters = useMemo(() => {
    const hasSearch = searchQuery.trim().length > 0;

    const hasDate = !!dateRange?.startDate || !!dateRange?.endDate;

    const hasFilters = Object.values(filters).some(
      (value) => value !== null && value !== undefined && value !== "",
    );

    return hasSearch || hasDate || hasFilters;
  }, [searchQuery, dateRange, filters]);

  const resetFilters = () => {
    setSearchQuery("");
    setDateRange(null);
    setFilters({});
  };

  return {
    filteredData,
    setSearch,
    setDate,
    setFilter, // ✅ ONE FUNCTION FOR ALL DROPDOWNS
    resetFilters,
    hasActiveFilters,
  };
}
