import { useState } from "react";
import taskService from "../../../services/taskService";

export default function AdminSubredditSync() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [saved, setSaved] = useState([]);
  const [selected, setSelected] = useState(new Set());
  const [selectedSaved, setSelectedSaved] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
  const [success, setSuccess] = useState("");
  const [savedLoading, setSavedLoading] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const [filters, setFilters] = useState({
    minSubscribers: 10000,
    excludeNSFW: true,
  });

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setSuccess("");
    const res = await taskService.searchSubreddits({
      q: query,
      limit: 50,
    });
    setResults(res.data || []);
    setSelected(new Set());
    setLoading(false);
  };

  const toggleSelect = (name) => {
    const copy = new Set(selected);
    copy.has(name) ? copy.delete(name) : copy.add(name);
    setSelected(copy);
  };

  const handleSave = async (mode) => {
    if (!results.length) return;
    setSaving(true);
    setSuccess("");

    const res = await taskService.saveSubreddits({
      mode,
      minSubscribers: filters.minSubscribers,
      excludeNSFW: filters.excludeNSFW,
      subreddits:
        mode === "SELECTED"
          ? results.filter((r) => selected.has(r.name))
          : results,
    });

    setResults([]);
    setSelected(new Set());
    setQuery("");
    setSaving(false);

    if (res?.data?.success) {
      setSuccess(
        `Saved ${res.data.saved} subreddits, skipped ${res.data.skipped}`
      );
    }
  };

  const loadSaved = async () => {
    setSavedLoading(true);
    setShowSaved(true);
    const res = await taskService.getSavedSubreddits();
    console.log(res);
    setSaved(res?.data?.data || []);
    setSelectedSaved(new Set());
    setSavedLoading(false);
  };

  const toggleSavedSelect = (id) => {
    const copy = new Set(selectedSaved);
    copy.has(id) ? copy.delete(id) : copy.add(id);
    setSelectedSaved(copy);
  };

  const handleDeleteSaved = async (id) => {
    setDeletingId(id);
    await taskService.deleteSubreddit(id);
    setSaved((prev) => prev.filter((s) => s._id !== id));
    setSelectedSaved((prev) => {
      const copy = new Set(prev);
      copy.delete(id);
      return copy;
    });
    setDeletingId(null);
  };

  const handleBulkDelete = async () => {
    if (selectedSaved.size === 0) return;
    const ids = Array.from(selectedSaved);
    await taskService.bulkDeleteSubreddits({ ids });
    setSaved((prev) => prev.filter((s) => !selectedSaved.has(s._id)));
    setSelectedSaved(new Set());
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-black">Subreddit Sync</h1>
        <p className="text-sm text-gray-500 mt-1">
          Search, filter and sync approved subreddits
        </p>
      </div>

      {success && (
        <div className="mb-6 border border-[#53a3ff] bg-[#53a3ff]/10 text-[#53a3ff] px-4 py-3 rounded-xl">
          {success}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search keyword (e.g. tech, memes)"
          className="flex-1 border border-gray-300 rounded-xl px-4 py-2 focus:ring-2 focus:ring-[#53a3ff]"
        />
        <button
          onClick={handleSearch}
          disabled={loading}
          className="bg-black text-white px-6 py-2 rounded-xl disabled:opacity-40"
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      <div className="bg-gray-50 border rounded-xl p-4 mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <input
          type="number"
          value={filters.minSubscribers}
          onChange={(e) =>
            setFilters({ ...filters, minSubscribers: e.target.value })
          }
          className="border rounded-lg px-3 py-2"
          placeholder="Min subscribers"
        />

        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={filters.excludeNSFW}
            onChange={() =>
              setFilters({ ...filters, excludeNSFW: !filters.excludeNSFW })
            }
          />
          Exclude NSFW
        </label>

        <button
          onClick={loadSaved}
          className="border border-[#53a3ff] text-[#53a3ff] rounded-xl px-4 py-2 hover:bg-[#53a3ff]/10"
        >
          View Saved
        </button>
      </div>

      {results.length > 0 && (
        <>
          <div className="grid gap-4 sm:hidden mb-6">
            {results.map((sub) => (
              <div
                key={sub.name}
                className="border rounded-xl p-4 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold">r/{sub.name}</p>
                  <p className="text-xs text-gray-500">
                    {sub.subscribers?.toLocaleString()} members
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={selected.has(sub.name)}
                  onChange={() => toggleSelect(sub.name)}
                />
              </div>
            ))}
          </div>

          <div className="hidden sm:block bg-white border rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3">Select</th>
                  <th className="p-3 text-left">Subreddit</th>
                  <th className="p-3 text-center">Subscribers</th>
                  <th className="p-3 text-center">NSFW</th>
                </tr>
              </thead>
              <tbody>
                {results.map((sub) => (
                  <tr key={sub.name} className="border-t">
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        checked={selected.has(sub.name)}
                        onChange={() => toggleSelect(sub.name)}
                      />
                    </td>
                    <td className="p-3 font-medium">r/{sub.name}</td>
                    <td className="p-3 text-center">
                      {sub.subscribers?.toLocaleString()}
                    </td>
                    <td className="p-3 text-center">
                      {sub.nsfw ? "Yes" : "No"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex gap-3 justify-end mt-6">
            <button
              onClick={() => handleSave("SELECTED")}
              disabled={selected.size === 0}
              className="bg-[#53a3ff] text-white px-5 py-2 rounded-xl disabled:opacity-40"
            >
              Save Selected
            </button>
            <button
              onClick={() => handleSave("ALL")}
              className="bg-black text-white px-5 py-2 rounded-xl"
            >
              Save All
            </button>
            <button
              onClick={() => handleSave("FILTERED")}
              className="border border-[#53a3ff] text-[#53a3ff] px-5 py-2 rounded-xl"
            >
              Save Filtered
            </button>
          </div>
        </>
      )}

      {showSaved && (
        <div className="mt-10">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-black">Saved Subreddits</h2>
            {selectedSaved.size > 0 && (
              <button
                onClick={handleBulkDelete}
                className="bg-black text-white px-4 py-2 rounded-xl text-sm"
              >
                Delete Selected ({selectedSaved.size})
              </button>
            )}
          </div>

          {savedLoading && <p className="text-gray-500">Loading...</p>}

          {!savedLoading && saved.length === 0 && (
            <div className="border rounded-xl p-4 text-gray-400">
              No saved subreddits
            </div>
          )}

          {!savedLoading && saved.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {saved.map((s) => (
                <div
                  key={s._id}
                  className="border rounded-xl p-3 flex justify-between items-center"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedSaved.has(s._id)}
                      onChange={() => toggleSavedSelect(s._id)}
                    />
                    <span className="font-medium">r/{s.name}</span>
                  </div>
                  <button
                    onClick={() => handleDeleteSaved(s._id)}
                    disabled={deletingId === s._id}
                    className="text-xs text-red-500"
                  >
                    {deletingId === s._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
