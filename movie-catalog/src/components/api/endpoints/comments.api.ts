import type { IComment } from "../../../interface/IComment";
import instance from "../instance";

export class CommentAPIService {
    static async getAllComments() {
        try {
            const response = await instance.get('comments.json');
            return response.data;
        } catch (error) {
            console.error("Error when fetching comments:", error);
        }
    }

    static async createComment(comment: Omit<IComment, "id">) {
        try {
            const response = await instance.post('comments.json', comment);
            return response.data.name;
        } catch (error) {
            console.error("Error when creating comment", error);
        }
    }

    static async deleteComment(id: string) {
        try {
            await instance.delete(`comments/${id}.json`);
        } catch (error) {
            console.error("Error when deleting comment", error);
        }
    }

    static async updateComment(id: string, comment: Omit<IComment, "id">) {
        try {
            await instance.put(`comments/${id}.json`, comment);
        } catch (error) {
            console.error("Error when updating comment", error);
        }
    }
}