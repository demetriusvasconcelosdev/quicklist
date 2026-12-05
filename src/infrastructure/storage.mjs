export function browserStore(storage) {
  return {
    load() {
      try {
        const rows = JSON.parse(storage.getItem("quicklist") || "[]");
        return Array.isArray(rows) ? rows : [];
      } catch {
        return [];
      }
    },
    save(items) {
      storage.setItem("quicklist", JSON.stringify(items));
    },
  };
}
