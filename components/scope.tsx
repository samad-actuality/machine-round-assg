"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Bold, Italic, List, Pencil } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";

export const ScopeTemplate = ({
  showEditor,
  content,
  setContent,
}: {
  showEditor: boolean;
  content: string;
  setContent: (content: string) => void;
}) => {
  return (
    <>
      <A3Page>
        <div
          className='absolute'
          style={{
            left: "0.5in",
            top: "0.5in",
            width: "1.88in",
            height: "0.9372in",
          }}
        >
          <img
            src='https://www.actuality.live/__0101__new__actuality__/assets/actuality.svg'
            alt='logo'
            width={"100%"}
            height={"100%"}
          />
        </div>
        {showEditor && (
          <TiptapEditorDialog content={content} setContent={setContent} />
        )}
        <BottomStripTrinity />
        <div
          id="content-container"
          className='absolute'
          style={{
            top: "1.5758in",
            left: "0.5in",
            height: `${8.6242}in`,
            width: inchesToPixels(16),
            //   border: "1px solid red",
          }}
        >
          <TiptapEditor canEdit={false} content={content} />
        </div>
      </A3Page>
    </>
  );
};

function inchesToPixels(inches: number, dpi: number = 96): number {
  return inches * dpi;
}

const A3Page = ({
  children,
  className,
  // showShadow,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties | undefined;
  // showShadow?: boolean;
  id?: string;
}) => {
  return (
    <div
      id={id}
      className={`rfp-response-section relative  overflow-hidden bg-white ${className} border`}
      style={{
        minWidth: inchesToPixels(17),
        minHeight: inchesToPixels(11),
        maxWidth: inchesToPixels(17),
        maxHeight: inchesToPixels(11),
        width: "100%",
        height: "100%",
        boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
      }}
    >
      {children}
    </div>
  );
};

export const BottomStripTrinity = () => {
  return (
    <div
      className='absolute'
      style={{
        left: "0in",
        top: "10.5244in",
        width: "17in",
        height: "0.3611in",
        backgroundColor: "#bbe4ff",
        zIndex: 50,
      }}
    >
      <div
        style={{
          position: "absolute",
          right: "0.5in",
          top: "50%",
          transform: "translateY(-50%)",
          fontFamily: "Fira Sans, var(--font-fira-sans-regular)",
          fontSize: "12pt",
          lineHeight: "14.4pt",
          color: "#414142",
          letterSpacing: "0.01em",
          whiteSpace: "nowrap",
        }}
      >
        Hello world | Here goes something, something...
      </div>
    </div>
  );
};

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) {
    return null;
  }

  return (
    <div className='flex gap-2 p-2 border-b bg-gray-50 flex-wrap'>
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        disabled={!editor.can().chain().focus().toggleBold().run()}
        className={`p-1.5 rounded hover:bg-gray-200 transition-colors ${editor.isActive("bold") ? "bg-blue-100 text-blue-600" : "text-gray-600"}`}
        title='Bold'
      >
        <Bold className='w-4 h-4' />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        disabled={!editor.can().chain().focus().toggleItalic().run()}
        className={`p-1.5 rounded hover:bg-gray-200 transition-colors ${editor.isActive("italic") ? "bg-blue-100 text-blue-600" : "text-gray-600"}`}
        title='Italic'
      >
        <Italic className='w-4 h-4' />
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={`p-1.5 rounded hover:bg-gray-200 transition-colors ${editor.isActive("bulletList") ? "bg-blue-100 text-blue-600" : "text-gray-600"}`}
        title='Bullet List'
      >
        <List className='w-4 h-4' />
      </button>
    </div>
  );
};

const TiptapEditor = ({
  canEdit,
  content,
  onUpdate,
}: {
  canEdit: boolean;
  content: string;
  onUpdate?: (content: string) => void;
}) => {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit],
    content,
    onUpdate: ({ editor }) => {
      onUpdate?.(editor.getHTML());
    },
    editable: canEdit,
    editorProps: {
      attributes: {
        class: "prose prose-sm max-w-none p-4 focus:outline-none min-h-[150px]",
      },
    },
  });
  if (!canEdit) {
    return <EditorContent editor={editor} className='h-full overflow-y-auto' />;
  }
  return (
    <div className='flex flex-col h-full bg-white rounded shadow-sm overflow'>
      <MenuBar editor={editor} />
      <div className='flex-1 overflow-y-auto'>
        <EditorContent editor={editor} className='h-full' />
      </div>
    </div>
  );
};

const TiptapEditorDialog = ({
  content,
  setContent,
}: {
  content: string;
  setContent: (content: string) => void;
}) => {
  const [openEditor, setOpenEditor] = useState(false);
  const [contentClone, setContentClone] = useState(content);
  const handleSave = () => {
    setContent(contentClone);
    setOpenEditor(false);
  };

  return (
    <Dialog
      open={openEditor}
      onOpenChange={(o) => {
        if (o) {
          setContentClone(content);
        }
        setOpenEditor(o);
      }}
    >
      <DialogTrigger>
        <Button
          className='absolute top-[1.5758in] left-[4px] cursor-pointer'
          onClick={() => {
            setOpenEditor(true);
          }}
          size={"icon"}
          variant={"ghost"}
        >
          <Pencil className='size-3' />
        </Button>
      </DialogTrigger>

      <DialogContent
        className={`max-w-[70vw] min-w-[70vw] max-h-[90vh] min-h-[70vh] flex flex-col flex-4 p-4`}
      >
        <DialogHeader>
          <DialogTitle>Edit Project Scope</DialogTitle>
        </DialogHeader>
        <div className='flex-1 overflow-y-auto h-full'>
          <TiptapEditor
            canEdit={true}
            content={contentClone}
            onUpdate={setContentClone}
          />
        </div>
        <DialogFooter>
          <Button onClick={handleSave}>Save</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
