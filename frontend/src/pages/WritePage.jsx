import { useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";

export default function WritePage() {
  const [title, setTitle] = useState("");
  const [cover, setCover] = useState("");

  const editor = useEditor({
    extensions: [StarterKit, Image],
    content: "",
  });

  const addImage = () => {
    const link = prompt("Enter Image URL");
    if (link) editor.chain().focus().setImage({ src: link }).run();
  };

  return (
    <div className="max-w-3xl mx-auto mt-16">
      
      {/* Cover Image Upload Button */}
      <div className="mb-6 flex flex-col gap-3">
        {cover && <img src={cover} className="rounded-xl w-full" alt="" />}
        
        <input
          type="text"
          placeholder="Add cover image URL"
          className="border p-3 rounded-lg"
          value={cover}
          onChange={(e)=>setCover(e.target.value)}
        />
      </div>

      {/* Title */}
      <input
        className="text-4xl font-semibold mb-6 w-full outline-none"
        placeholder="Title..."
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
      />

      {/* Editor */}
      <div className="border rounded-xl p-4 min-h-[300px]">
        <div className="flex gap-3 mb-3">
          <button onClick={()=> editor.chain().focus().toggleBold().run()}>Bold</button>
          <button onClick={()=> editor.chain().focus().toggleItalic().run()}>Italic</button>
          <button onClick={addImage}>Insert Image</button>
        </div>
        <EditorContent editor={editor} className="prose w-full" />
      </div>

    </div>
  );
}
