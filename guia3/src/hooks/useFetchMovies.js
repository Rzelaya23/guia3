import { useEffect, useState } from "react";

export const API_KEY = "cb88a359";

export function useFetchMovies(query) {
    const [movies, setMovies] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        const q = query.trim();

        if (q.length < 3) {
            setMovies([]);
            setError("");
            return;
        }

        async function fetchMovies() {
            try {
                setIsLoading(true);
                setError("");

                const response = await fetch(
                    `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(q)}`
                );

                if (!response.ok) throw new Error("Error al cargar películas");

                const data = await response.json();

                if (data.Response === "False") throw new Error(data.Error || "No se encontraron resultados");

                setMovies(data.Search || []);
            } catch (err) {
                setError(err.message);
                setMovies([]);
            } finally {
                setIsLoading(false);
            }
        }

        fetchMovies();
    }, [query]);

    return { movies, isLoading, error };
}