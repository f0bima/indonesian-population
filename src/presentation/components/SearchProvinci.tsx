import { useDebounce } from "use-debounce";
import { useDatasetContext } from "../context/dataset.context";
import { useEffect, useState } from "react";

const SearchProvinci = () => {
  const { setProvinciKeyword } = useDatasetContext();
  const [keyword, setKeyword] = useState<string>();
  const [keywordDebounce] = useDebounce<string | undefined>(keyword, 300);

  useEffect(() => {
    setProvinciKeyword(keywordDebounce);
  }, [keywordDebounce, setProvinciKeyword]);
  return (
    <input
      onChange={(e) => {
        setKeyword(e.target.value);
      }}
      placeholder="Search Provincies"
      className="p-2 border rounded-xl w-full"
    />
  );
};

export default SearchProvinci;
