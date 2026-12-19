export function browserStore(storage) {
  return {
    load() {
      try {
        const rows = JSON.parse(storage.getItem("quicklist") || "[]");
        return Array.isArray(rows)
          ? rows.filter(
              (row) =>
                typeof row?.name === "string" && typeof row.done === "boolean",
            )
          : [];
      } catch {
        return [];
      }
    },
    save(items) {
      try {
        storage.setItem("quicklist", JSON.stringify(items));
        return true;
      } catch {
        return false;
      }
    },
  };
}
