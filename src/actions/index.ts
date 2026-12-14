'use server';

import { db } from "@/db";
import { redirect } from "next/navigation";

export async function updateSnippet(id: number, code: string) {
    console.log('Update Snippet called with:', { id, code });

    try {
        await db.snippet.update({
            where: { id },
            data: { code },
        });
    } catch (error) {
        console.error("Error updating snippet:", error);
        throw new Error("Failed to update snippet");
    }

    redirect(`/snippets/${id}`);
}

export async function deleteSnippet(id: number) {
    console.log('Delete Snippet called with:', { id });

    try {
        await db.snippet.delete({
            where: { id },
        });
    } catch (error) {
        console.error("Error deleting snippet:", error);
        throw new Error("Failed to delete snippet");
    }

    redirect(`/`);
}
