import { SearchBar } from "@/components/ui/searchbar";

type SearchBoxProps = {
  onSearch: (query: string) => void;
};

export default function SearchBox({ onSearch }: SearchBoxProps) {
  return (
    <SearchBar
      placeholder="Search transactions..."
      debounceMs={300}
      onSearch={onSearch}
    />
  );
}
