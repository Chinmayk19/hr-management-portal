const SORT_OPTIONS = [
  { label: "Default order", value: "" },
  { label: "Name: A to Z", value: "firstName:asc" },
  { label: "Name: Z to A", value: "firstName:desc" },
  { label: "Department: A to Z", value: "department:asc" },
  { label: "Department: Z to A", value: "department:desc" },
  { label: "Salary: Low to High", value: "salary:asc" },
  { label: "Salary: High to Low", value: "salary:desc" },
  { label: "Joining Date: Oldest", value: "joiningDate:asc" },
  { label: "Joining Date: Newest", value: "joiningDate:desc" },
];

const EmployeeSortControl = ({
  sorting,
  onSortingChange,
}) => {
  const currentSort = sorting[0];

  const value = currentSort
    ? `${currentSort.id}:${currentSort.desc ? "desc" : "asc"}`
    : "";

  const handleChange = (event) => {
    const selectedValue = event.target.value;

    if (!selectedValue) {
      onSortingChange([]);
      return;
    }

    const [id, direction] = selectedValue.split(":");

    onSortingChange([
      {
        id,
        desc: direction === "desc",
      },
    ]);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 border-b border-border px-3 py-3 sm:px-4">
      <label
        htmlFor="employee-sort"
        className="text-sm font-medium text-text-secondary"
      >
        Sort by
      </label>

      <select
        id="employee-sort"
        value={value}
        onChange={handleChange}
        className="min-h-10 min-w-0 flex-1 cursor-pointer rounded-lg border border-border bg-surface px-3 text-sm outline-none focus:border-primary sm:max-w-64"
      >
        {SORT_OPTIONS.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default EmployeeSortControl;