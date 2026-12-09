"use client";

import { List } from "lucide-react";

import DocumentItem from "@/components/common/document-item";
import PreviewDialog from "@/components/common/preview-dialog";
import SectionWrapper from "@/components/common/section-wrapper";
import { useModal } from "@/hooks/use-modal";

interface DetailOtherDocument {
  id: string;
  filePath: string;
  originalFileName: string;
}

interface IProps {
  remark?: string | null;
  remarkLabel?: string;
  documents: DetailOtherDocument[];
}

export default function DetailOtherSection({
  remark,
  remarkLabel = "Remark",
  documents,
}: IProps) {
  const { modal, openModal, setOpen, isOpen } = useModal<
    "preview",
    DetailOtherDocument
  >();

  return (
    <>
      <SectionWrapper title="Other" icon={List}>
        <div className="flex min-w-0 flex-col gap-4 p-3 sm:gap-5 sm:p-5">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">{remarkLabel}</p>
            <p className="mt-1 text-sm break-words text-foreground">
              {remark?.trim() || "Not available"}
            </p>
          </div>

          <div className="min-w-0">
            <p className="text-sm text-muted-foreground">Attachment</p>
            {documents.length ? (
              <div className="mt-2 flex min-w-0 flex-wrap gap-2">
                {documents.map((document) => (
                  <DocumentItem
                    key={document.id}
                    src={document.filePath}
                    fileName={document.originalFileName}
                    alt={document.originalFileName}
                    onView={() => openModal("preview", document)}
                    className="!size-14 sm:!size-[72px]"
                  />
                ))}
              </div>
            ) : (
              <p className="mt-1 text-sm text-muted-foreground">
                No documents uploaded.
              </p>
            )}
          </div>
        </div>
      </SectionWrapper>
      {isOpen("preview") && modal.data ? (
        <PreviewDialog
          onClose={() => setOpen(false)}
          src={modal.data.filePath}
          title={modal.data.originalFileName}
          fileName={modal.data.originalFileName}
        />
      ) : null}
    </>
  );
}
