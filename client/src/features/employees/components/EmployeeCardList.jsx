import { useRef, useLayoutEffect } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import EmployeeCard from "./EmployeeCard";

const VIRTUALIZATION_THRESHOLD = 25;
const ESTIMATED_CARD_HEIGHT = 250;
const OVERSCAN = 3;

const EmployeeCardList = ({ employees, isLoading, onView, onEdit, onDelete, scrollResetKey }) => {
  "use no memo";

  const containerRef = useRef(null);

  const shouldVirtualize = !isLoading && employees.length > VIRTUALIZATION_THRESHOLD;

  // TanStack Virtual is incompatible with React Compiler memoization.
  // eslint-disable-next-line react-hooks/incompatible-library
  const virtualizer = useVirtualizer({
    count: shouldVirtualize ? employees.length : 0,
    getScrollElement: () => containerRef.current,
    estimateSize: () => ESTIMATED_CARD_HEIGHT,
    getItemKey: (index) => employees[index]._id,
    overscan: OVERSCAN,
    enabled: shouldVirtualize,
  });

  useLayoutEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
  }, [scrollResetKey]);

  const renderCard = (employee) => (
    <EmployeeCard employee={employee} onView={onView} onEdit={onEdit} onDelete={onDelete} />
  );

  return (
    <div
      ref={containerRef}
      className={`min-w-0 bg-background p-3 sm:p-4 ${shouldVirtualize ? "max-h-[65dvh] overflow-y-auto" : ""}`}
    >
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }, (_, index) => (
            <div key={index} className="animate-pulse rounded-xl border border-border bg-surface p-4">
              <div className="flex items-center gap-3">
                <div className="size-11 rounded-full bg-slate-200" />

                <div className="flex-1 space-y-2">
                  <div className="h-4 w-32 max-w-full rounded bg-slate-200" />
                  <div className="h-3 w-20 rounded bg-slate-200" />
                </div>
              </div>

              <div className="mt-5 h-24 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      ) : employees.length === 0 ? (
        <div className="py-12 text-center text-sm text-text-secondary">No employees found.</div>
      ) : shouldVirtualize ? (
        <div
          className="relative w-full"
          style={{
            height: virtualizer.getTotalSize(),
          }}
        >
          {virtualizer.getVirtualItems().map((virtualItem) => (
            <div
              key={virtualItem.key}
              data-index={virtualItem.index}
              ref={virtualizer.measureElement}
              className="absolute left-0 top-0 w-full pb-3"
              style={{
                transform: `translateY(${virtualItem.start}px)`,
              }}
            >
              {renderCard(employees[virtualItem.index])}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {employees.map((employee) => (
            <div key={employee._id}>{renderCard(employee)}</div>
          ))}
        </div>
      )}
    </div>
  );
};

export default EmployeeCardList;
