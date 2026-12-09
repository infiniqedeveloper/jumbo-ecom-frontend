import type { Editor } from "@tiptap/react";

export const RICH_TEXT_TOOLBAR_BUTTON_SIZE = {
  default: {
    button: "size-8 min-h-8 min-w-8",
    icon: "size-3.5",
    divider: "h-5",
    gap: "gap-0.5",
    pad: "px-1.5 py-1",
  },
  sm: {
    button: "size-7 min-h-7 min-w-7",
    icon: "size-3",
    divider: "h-3.5",
    gap: "gap-0",
    pad: "px-1 py-0.5",
  },
} as const;

export function runRichTextToolbarCommand(editor: Editor, command: string) {
  const chain = editor.chain().focus();

  switch (command) {
    case "bold":
      chain.toggleBold().run();
      break;
    case "italic":
      chain.toggleItalic().run();
      break;
    case "underline":
      chain.toggleUnderline().run();
      break;
    case "strike":
      chain.toggleStrike().run();
      break;
    case "bulletList":
      chain.toggleBulletList().run();
      break;
    case "orderedList":
      chain.toggleOrderedList().run();
      break;
    case "undo":
      chain.undo().run();
      break;
    case "redo":
      chain.redo().run();
      break;
    default:
      break;
  }
}

export function isRichTextToolbarCommandActive(editor: Editor, command: string) {
  switch (command) {
    case "bold":
      return editor.isActive("bold");
    case "italic":
      return editor.isActive("italic");
    case "underline":
      return editor.isActive("underline");
    case "strike":
      return editor.isActive("strike");
    case "bulletList":
      return editor.isActive("bulletList");
    case "orderedList":
      return editor.isActive("orderedList");
    default:
      return false;
  }
}

export function isRichTextToolbarCommandDisabled(editor: Editor, command: string) {
  if (command === "undo") return !editor.can().undo();
  if (command === "redo") return !editor.can().redo();
  return false;
}
