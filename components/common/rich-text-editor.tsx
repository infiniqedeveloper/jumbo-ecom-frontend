"use client";

import { forwardRef, useEffect } from "react";
import Placeholder from "@tiptap/extension-placeholder";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

import { cn } from "@/lib/utils";

import RichTextEditorToolbar from "./rich-text-editor-toolbar";

const editorFrameStyles = cn(
  "relative flex w-full flex-col overflow-hidden rounded border border-border bg-background text-foreground shadow-sm transition-all",
  "focus-within:border-brand-primary focus-within:outline-none focus-within:ring-0",
  "aria-invalid:border-destructive aria-invalid:ring-destructive/20 aria-invalid:ring-3",
);

const EDITOR_SIZE = {
  default: {
    content: cn(
      "min-h-[180px] max-h-[180px] overflow-y-auto overscroll-contain px-3 py-2 text-sm text-foreground outline-none",
      "[&_.tiptap]:outline-none",
      "[&_.tiptap_ul]:my-2 [&_.tiptap_ul]:list-disc [&_.tiptap_ul]:pl-5",
      "[&_.tiptap_ol]:my-2 [&_.tiptap_ol]:list-decimal [&_.tiptap_ol]:pl-5",
      "[&_.tiptap_p]:my-1",
    ),
  },
  sm: {
    content: cn(
      "min-h-[120px] max-h-[120px] overflow-y-auto overscroll-contain px-2.5 py-1.5 text-sm text-foreground outline-none",
      "[&_.tiptap]:outline-none",
      "[&_.tiptap_ul]:my-1 [&_.tiptap_ul]:list-disc [&_.tiptap_ul]:pl-4",
      "[&_.tiptap_ol]:my-1 [&_.tiptap_ol]:list-decimal [&_.tiptap_ol]:pl-4",
      "[&_.tiptap_p]:my-0.5",
    ),
  },
} as const;

const placeholderClassName = cn(
  "[&_.tiptap_p.is-editor-empty:first-child]:before:pointer-events-none",
  "[&_.tiptap_p.is-editor-empty:first-child]:before:float-left",
  "[&_.tiptap_p.is-editor-empty:first-child]:before:h-0",
  "[&_.tiptap_p.is-editor-empty:first-child]:before:text-muted-foreground",
  "[&_.tiptap_p.is-editor-empty:first-child]:before:content-[attr(data-placeholder)]",
);

interface IProps {
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  invalid?: boolean;
  className?: string;
  id?: string;
  size?: keyof typeof EDITOR_SIZE;
}

const RichTextEditor = forwardRef<HTMLDivElement, IProps>(function RichTextEditor(
  {
    value = "",
    onChange,
    placeholder = "Start typing...",
    disabled = false,
    invalid = false,
    className,
    id,
    size = "default",
  },
  ref,
) {
  const sizeStyles = EDITOR_SIZE[size];

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Underline,
      Placeholder.configure({
        placeholder,
      }),
    ],
    content: value || "",
    editable: !disabled,
    editorProps: {
      attributes: {
        class: "tiptap",
        "data-placeholder": placeholder,
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      onChange?.(currentEditor.getHTML());
    },
    onBlur: ({ editor: currentEditor }) => {
      onChange?.(currentEditor.getHTML());
    },
  });

  useEffect(() => {
    if (!editor) return;

    editor.setEditable(!disabled);
  }, [disabled, editor]);

  useEffect(() => {
    if (!editor) return;

    const nextValue = value ?? "";
    const currentValue = editor.getHTML();

    if (nextValue !== currentValue) {
      editor.commands.setContent(nextValue, { emitUpdate: false });
    }
  }, [editor, value]);

  return (
    <div
      ref={ref}
      id={id}
      data-invalid={invalid ? "" : undefined}
      aria-invalid={invalid || undefined}
      className={cn(
        editorFrameStyles,
        disabled && "cursor-not-allowed border-border bg-muted opacity-100",
        className,
      )}
    >
      <RichTextEditorToolbar editor={editor} disabled={disabled} size={size} />
      <EditorContent
        editor={editor}
        className={cn(
          "min-h-0 shrink-0",
          sizeStyles.content,
          placeholderClassName,
          disabled && "pointer-events-none opacity-80",
        )}
      />
    </div>
  );
});

RichTextEditor.displayName = "RichTextEditor";

export default RichTextEditor;
