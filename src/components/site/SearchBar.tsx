import type { ChangeEvent, FormEvent } from "react";
import { Search } from "@/icons";

type SearchBarProps = {
  placeholder: string;
  buttonText: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  onSearch: () => void;
  label?: string;
  tone?: "glass" | "solid";
};

// Search field + button. Submitting with Enter runs the same search as the
// button, so the existing search handlers keep working unchanged.
export const SearchBar = ({
  placeholder,
  buttonText,
  onChange,
  onSearch,
  label = placeholder,
  tone = "glass",
}: SearchBarProps) => {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`flex w-full max-w-2xl flex-col gap-2 rounded-[1.75rem] p-2 sm:flex-row sm:items-center sm:rounded-full ${
        tone === "glass"
          ? "bg-white/10 ring-1 ring-white/25 backdrop-blur-xl"
          : "bg-white shadow-lift ring-1 ring-ink/5"
      }`}
    >
      <label className="relative flex-1">
        <span className="sr-only">{label}</span>
        <Search
          size={18}
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-ink-400"
          aria-hidden="true"
        />
        <input
          type="search"
          placeholder={placeholder}
          onChange={onChange}
          className="field pl-12 ring-0 focus:ring-2"
        />
      </label>
      <button type="submit" className="btn btn-primary">
        <Search size={16} aria-hidden="true" />
        {buttonText}
      </button>
    </form>
  );
};
