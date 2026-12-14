import { db } from "@/db";
import Link from "next/link";

export default async function Home() {
  const snippets = await db.snippet.findMany();

  const rendereSnippets = snippets.map((snippet) => (
    <div key={snippet.id} className="border rounded p-4 mb-4">
      <Link href={`/snippets/${snippet.id}`} className="font-bold">
        {snippet.title}
      </Link>
      <pre className="bg-gray-100 p-2 rounded mt-2">{snippet.code}</pre>
    </div>
  ));

  return (
    <div>
      <div className="flex justify-between items-center m-2">
        <h1 className="text-2xl font-bold mb-4">Snippets</h1>
        <Link
          href="/snippets/new"
          className="border rounded p-2 bg-blue-200 mb-4 inline-block"
        >
          Create New Snippet
        </Link>
      </div>
      <div className="flex gap-2 flex-col">
        {rendereSnippets}
      </div>
      
      
    </div>
  );
}
