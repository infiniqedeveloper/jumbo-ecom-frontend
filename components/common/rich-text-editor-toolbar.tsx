"use client";

import type { Editor } from "@tiptap/react";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Redo,
  Strikethrough,
  Underline,
  Undo,
} from "lucide-react";

import ActionButton from "@/components/common/action-button";
import {
  isRichTextToolbarCommandActive,
  isRichTextToolbarCommandDisabled,
  RICH_TEXT_TOOLBAR_BUTTON_SIZE,
  runRichTextToolbarCommand,
} from "@/components/common/helpers/rich-text-editor-toolbar";
import { cn } from "@/lib/utils";

interface IProps {
  editor: Editor | null;
  disabled?: boolean;
  size?: "default" | "sm";
}

const TOOLBAR_ITEMS = [
  { command: "bold", icon: Bold, label: "Bold" },
  { command: "italic", icon: Italic, label: "Italic" },
  { command: "underline", icon: Underline, label: "Underline" },
  { command: "strike", icon: Strikethrough, label: "Strikethrough" },
  { type: "divider" as const },
  { command: "bulletList", icon: List, label: "Bullet list" },
  { command: "orderedList", icon: ListOrdered, label: "Numbered list" },
  { type: "divider" as const },
  { command: "undo", icon: Undo, label: "Undo" },
  { command: "redo", icon: Redo, label: "Redo" },
];

export default function RichTextEditorToolbar({
  editor,
  disabled,
  size = "default",
}: IProps) {
  if (!editor) return null;

  const isDisabled = disabled || !editor.isEditable;
  const styles = RICH_TEXT_TOOLBAR_BUTTON_SIZE[size];

  return (
    <div
      className={cn(
        "flex flex-wrap items-center border-b border-border bg-muted/30",
        styles.gap,
        styles.pad,
      )}
      onMouseDown={(event) => event.preventDefault()}
    >
      {TOOLBAR_ITEMS.map((item, index) => {
        if ("type" in item && item.type === "divider") {
          return (
            <span
              key={`divider-${index}`}
              className={cn("mx-0.5 w-px bg-border", styles.divider)}
              aria-hidden
            />
          );
        }

        const { command, icon, label } = item;

        return (
          <ActionButton
            key={command}
            icon={icon}
            variant="ghost"
            shape="square"
            size="sm"
            tooltip={label}
            aria-label={label}
            disabled={
              isDisabled || isRichTextToolbarCommandDisabled(editor, command)
            }
            iconClassName={styles.icon}
            className={cn(
              styles.button,
              isRichTextToolbarCommandActive(editor, command) &&
                "bg-muted text-brand-primary",
            )}
            onClick={() => runRichTextToolbarCommand(editor, command)}
          />
        );
      })}
    </div>
  );
}
