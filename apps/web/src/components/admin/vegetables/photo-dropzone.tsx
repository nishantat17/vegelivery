import { useEffect, useRef, useState } from "react";
import type { DragEvent, KeyboardEvent } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Delete02Icon, Upload01Icon } from "@hugeicons/core-free-icons";
import { Button, ErrorMessage, Label } from "@heroui/react";

const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024;

type PhotoDropzoneProps = {
  name?: string;
  onChange?: (file: File | null) => void;
};

function formatFileSize(bytes: number) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${Math.round(bytes / 1024)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function PhotoDropzone({
  name = "photo",
  onChange,
}: PhotoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const updateFile = (nextFile: File | null) => {
    setFile(nextFile);
    setPreviewUrl(nextFile ? URL.createObjectURL(nextFile) : null);
    onChange?.(nextFile);
  };

  const clearFile = () => {
    updateFile(null);
    setError(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleFile = (nextFile: File | null) => {
    if (!nextFile) {
      return;
    }

    if (!ACCEPTED_IMAGE_TYPES.includes(nextFile.type)) {
      clearFile();
      setError("Please choose a PNG, JPG, or WebP image.");
      return;
    }

    if (nextFile.size > MAX_IMAGE_SIZE) {
      clearFile();
      setError("The image must be 5 MB or smaller.");
      return;
    }

    setError(null);
    updateFile(nextFile);
  };

  const openFilePicker = () => {
    inputRef.current?.click();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openFilePicker();
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const droppedFile = event.dataTransfer.files[0] ?? null;

    if (droppedFile && inputRef.current) {
      const transfer = new DataTransfer();
      transfer.items.add(droppedFile);
      inputRef.current.files = transfer.files;
    }

    handleFile(droppedFile);
  };

  return (
    <div className="flex flex-col gap-2">
      <Label>Photo (optional)</Label>
      <input
        ref={inputRef}
        accept={ACCEPTED_IMAGE_TYPES.join(",")}
        aria-hidden="true"
        className="hidden"
        name={name}
        tabIndex={-1}
        type="file"
        onChange={(event) => {
          handleFile(event.target.files?.[0] ?? null);
        }}
      />

      {file && previewUrl ? (
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <img
            alt="Selected vegetable preview"
            className="aspect-video w-full object-cover"
            src={previewUrl}
          />
          <div className="flex items-center justify-between gap-3 p-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{file.name}</p>
              <p className="text-xs text-muted">{formatFileSize(file.size)}</p>
            </div>
            <Button
              isIconOnly
              aria-label="Remove photo"
              size="sm"
              type="button"
              variant="tertiary"
              onPress={clearFile}
            >
              <HugeiconsIcon icon={Delete02Icon} className="size-4" />
            </Button>
          </div>
        </div>
      ) : (
        <div
          aria-label="Upload vegetable photo"
          className={`flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-colors ${
            isDragging
              ? "border-accent bg-background"
              : "border-border bg-background hover:border-accent/60"
          }`}
          role="button"
          tabIndex={0}
          onClick={openFilePicker}
          onDragLeave={() => setIsDragging(false)}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDrop={handleDrop}
          onKeyDown={handleKeyDown}
        >
          <div className="flex size-11 items-center justify-center rounded-full bg-default text-muted">
            <HugeiconsIcon icon={Upload01Icon} className="size-5" />
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">
              Click to upload or drag and drop
            </p>
            <p className="text-xs text-muted">PNG, JPG, or WebP up to 5 MB</p>
          </div>
        </div>
      )}

      {error ? <ErrorMessage>{error}</ErrorMessage> : null}
    </div>
  );
}
