import { db } from "@/db";
import { notFound } from "next/navigation";
import SnippetEditForm from '@/components/snipper-edit-form';

interface SnippetEditPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function SnippetEditPage(props: SnippetEditPageProps) {
    const { id } = await props.params;
 
    const snippetId = parseInt(id);
    const snippet = await db.snippet.findFirst({
        where: { id: snippetId },
    });

    if (!snippet) {
        notFound();
    }

    console.log("Fetched snippet for editing:", snippet);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Edit Snippet with id: {id}</h1>
            <SnippetEditForm snippet={snippet} />
        </div>
    );
}
