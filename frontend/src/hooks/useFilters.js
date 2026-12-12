import { useState } from "react";
import useDebounce from "./useDebounce";

export default function useFilters() {
    const [type, setType] = useState("");
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 400);

    return {
        type,
        setType,
        search,
        setSearch,
        query: {
            type: type || undefined,
            search: debouncedSearch || undefined,
        },
    };
}