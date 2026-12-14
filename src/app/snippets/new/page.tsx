import { db } from "@/db";
import { redirect } from "next/navigation";

export default function SnippetCreatePage() {
    async function createSnippet(data: FormData) {
        "use server";
        const title = data.get("title")?.valueOf();
        const code = data.get("code")?.valueOf();

        if (typeof title !== "string" || typeof code !== "string") {
            throw new Error("Invalid form data");
        }

        const snippet = await db.snippet.create({
            data: {
                title,
                code
            }
        });

        console.log("Created snippet:", snippet);
        redirect('/');
    }

    return (
        <form action={createSnippet}>
            <h3 className="m-3 font-bold">Create a Snippet</h3>
            <div className="flex flex-col gap-4">
                <div className="flex gap-4">
                    <label htmlFor="title" className="w-12">
                        Title:
                    </label>
                    <input
                        name="title"
                        type="text"
                        id="title"
                        className="border rounded p-2 w-full"
                    />
                </div>

                <div className="flex gap-4">
                    <label htmlFor="code" className="w-12">
                        Code:
                    </label>
                    <textarea
                        name="code"
                        id="code"
                        className="border rounded p-2 w-full"
                    />
                </div>
                
                <button
                    type="submit"
                    className="border rounded p-2 bg-blue-200"
                >
                    Create Snippet
                </button>
            </div>
        </form>
    );
}