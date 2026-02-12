import type { IMovies } from "../../../interface/IMovies";
import instance from "../instance";

export class MovieAPIService {
    static async getAllMovies() {
        try {
            const response = await instance.get("movies.json");
            return response.data;
        } catch (error) {
            console.error("Error fetching movies:", error);
            throw error;
        }
    }

    static async createMovie(movie: Omit<IMovies, "id">) {
        try {
            const response = await instance.post("movies.json", movie);
            return response.data.name;
        } catch (error) {
            console.error("Error when creating movie:", error);
        }
    }

    static async deleteMovie(id: string) {
        try {
            await instance.delete(`movies/${id}.json`);
        } catch (error) {
            console.error("Error when deleting movie:", error);
        }
    }

    static async updateMovie(id: string, movie: Omit<IMovies, "id">) {
        try {
            await instance.put(`movies/${id}.json`, movie);
        } catch (error) {
            console.error("Error when updating movie", error);
        }
    }
}