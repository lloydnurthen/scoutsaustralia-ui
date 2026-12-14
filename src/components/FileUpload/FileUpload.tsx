import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { IconClose, IconDocument, IconUpload } from "../../icons/icons";
import { FieldError, FieldHint, useFieldIds } from "../Field/Field";

export interface FileUploadProps {
  /** The question, in sentence case: "Copy of your passport". */
  label: ReactNode;
  /** Say which kinds of file and how big: "A PDF, JPG or PNG, up to 10 MB". */
  hint?: ReactNode;
  /** What to fix, in plain words. */
  error?: ReactNode;
  /** File types, as for the input's accept attribute: ".pdf,.jpg,.png". */
  accept?: string;
  /** Let people choose more than one file. */
  multiple?: boolean;
  /** Called with the files chosen so far. */
  onChange?: (files: File[]) => void;
  /** Words on the button. Default "Choose File", or "Choose Files" when multiple. */
  buttonLabel?: string;
  name?: string;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

const sizeText = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

/**
 * Choose a file from the device. The button opens the device's own file
 * picker (and camera on a phone). Chosen files are listed with a Remove
 * button each.
 */
export function FileUpload({
  label,
  hint,
  error,
  accept,
  multiple = false,
  onChange,
  buttonLabel,
  name,
  id,
  required,
  disabled = false,
  className,
}: FileUploadProps) {
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error);
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const statusId = `${controlId}-status`;

  const update = (next: File[]) => {
    setFiles(next);
    onChange?.(next);
  };

  const remove = (index: number) => {
    const next = files.filter((_, i) => i !== index);
    update(next);
    if (inputRef.current) inputRef.current.value = "";
    inputRef.current?.focus();
  };

  return (
    <div className={["sa-field", "sa-upload", error && "sa-field--error", className].filter(Boolean).join(" ")}>
      <span className="sa-field__label" id={`${controlId}-label`}>
        {label}
      </span>
      {hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
      <div className="sa-upload__box">
        {/* The real file input sits over the button-styled label, so it gets
            keyboard focus, the click, and the label's name. */}
        <span className="sa-upload__pick">
        <input
          ref={inputRef}
          id={controlId}
          className="sa-upload__input"
          type="file"
          name={name}
          accept={accept}
          multiple={multiple}
          required={required}
          disabled={disabled}
          aria-labelledby={`${controlId}-label ${controlId}-button`}
          aria-describedby={[describedByIds, statusId].filter(Boolean).join(" ")}
          aria-invalid={error ? true : undefined}
          onChange={(e) => {
            const chosen = Array.from(e.target.files ?? []);
            update(multiple ? [...files, ...chosen] : chosen);
          }}
        />
        <label htmlFor={controlId} className="sa-button sa-button--outline sa-upload__button" id={`${controlId}-button`} aria-hidden="true">
          <IconUpload size={20} />
          {buttonLabel ?? (multiple ? "Choose Files" : "Choose File")}
        </label>
        </span>
        <span className="sa-upload__status" id={statusId} aria-live="polite">
          {files.length === 0 ? "No file chosen" : files.length === 1 ? "1 file chosen" : `${files.length} files chosen`}
        </span>
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
      {files.length > 0 ? (
        <ul className="sa-upload__list" aria-label="Chosen files">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="sa-upload__file">
              <IconDocument size={20} className="sa-upload__file-icon" />
              <span className="sa-upload__file-name">
                {f.name}
                <span className="sa-upload__file-size">{sizeText(f.size)}</span>
              </span>
              <button type="button" className="sa-upload__remove" onClick={() => remove(i)} aria-label={`Remove ${f.name}`}>
                <IconClose size={18} />
                <span aria-hidden="true">Remove</span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
