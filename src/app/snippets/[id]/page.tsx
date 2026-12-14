import { db } from "@/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import { deleteSnippet } from "@/actions";

interface SnippetShowPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SnippetShowPage(props: SnippetShowPageProps) {
    const { id } = await props.params;
 
    const snippet = await db.snippet.findFirst({
        where: { id: parseInt(id) },
    });

    if (!snippet) {
        notFound();
    }

    console.log("Fetched snippet:", snippet);

    return (
        <div>
            <div className="flex justify-between items-center m-4">
                <div >
                    <h1 className="text-2xl font-bold mb-4">Snippet</h1>
                    <p>ID: {snippet?.id}</p>
                    <p>Title: {snippet?.title}</p>
                </div>

                <div className="flex justify-between items-center gap-2">
                    <Link href={`/snippets/${snippet?.id}/edit`} className="border rounded p-2 bg-blue-200 mb-4 inline-block">
                        Edit
                    </Link>
                    <form action={deleteSnippet.bind(null, snippet?.id)}>
                        <button type="submit" className="border rounded p-2 bg-red-200 mb-4 inline-block">
                            Delete
                        </button>
                    </form>
                </div>
            </div>

            <pre className="bg-gray-100 p-2 rounded mt-2">
                <code>{snippet?.code}</code>
            </pre>
        </div>
    );
}