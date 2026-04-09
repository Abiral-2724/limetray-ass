import React, { useCallback } from "react";
import { useTaskContext } from "../context/TaskContext";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "completed", label: "Done" },
];

const FilterBar = React.memo(function FilterBar() {
  const { filter, setFilter, stats } = useTaskContext();
  const handleFilter = useCallback(k => setFilter(k), [setFilter]);

  const counts = { all: stats.total, pending: stats.pending, completed: stats.completed };

  return (
    <div className="filter-bar" role="tablist" aria-label="Filter tasks">
      {FILTERS.map(({ key, label }) => (
        <button
          key={key}
          className={`filter-btn ${filter === key ? "active" : ""}`}
          onClick={() => handleFilter(key)}
          role="tab"
          aria-selected={filter === key}
        >
          {label}
          <span className="f-pill">{counts[key]}</span>
        </button>
      ))}
    </div>
  );
});

export default FilterBar;