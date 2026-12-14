'use client';

import type { Snippet } from "@prisma/client";
import Editor from '@monaco-editor/react';
import { useState } from "react";
import { updateSnippet } from "@/actions";

interface SnippetEditFormProps {
    snippet: Snippet;
}

export default function SnippetEditForm({ snippet }: SnippetEditFormProps) {
    const [code, setCode] = useState<string>(snippet?.code || "");
    
    const handleEditorChange = (value: string = "") => {
        setCode(value);
    };

    const editSnippetAction = updateSnippet.bind(null, snippet.id, code);

    return (
        <div>
            <label htmlFor="title" className="block mb-1 font-semibold">
                Title
            </label>
            <Editor 
                height="40vh"
                language="javascript"
                theme="vs-dark"
                value={code}
                options={{ minimap: { enabled: false } }}
                onChange={handleEditorChange}
            />

            <form className="flex flex-col gap-4" action={editSnippetAction}>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    Save Changes
                </button>   
            </form>
        </div>    
    );
}
 