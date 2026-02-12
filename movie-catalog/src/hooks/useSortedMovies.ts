import { useMemo } from "react";
import type { IMovies } from "../interface/IMovies";

export const useSortedMovies = (movies: IMovies[], selected: string) => {
    const sortedMovies = useMemo(() => {
        if (!selected) {
            return [...movies];
        }
        return [...movies].sort((a, b) =>
            a[selected as keyof Omit<IMovies, 'id'>].localeCompare(
                b[selected as keyof Omit<IMovies, 'id'>],
            ),
        );
    }, [movies, selected]);
    return sortedMovies;
}