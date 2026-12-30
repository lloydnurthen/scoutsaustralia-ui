import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { IconClose, IconDelete, IconDocument, IconPhoto, IconUpload } from "../../icons/icons";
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
  /** Words in the box. Default "Choose a file, or drop it here". */
  buttonLabel?: string;
  name?: string;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  /**
   * How a chosen file is going, for apps that upload straight away: how far
   * along from 0 to 100, or what went wrong. With neither, the row shows its size.
   */
  stateOf?: (file: File) => { progress?: number; error?: ReactNode } | undefined;
  className?: string;
}

const sizeText = (bytes: number) =>
  bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;

/**
 * Choose a file from the device, or drop one on the box. The box opens the
 * device's own file picker (and camera on a phone). Chosen files are listed with a Remove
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
  stateOf,
  className,
}: FileUploadProps) {
  const { controlId, hintId, errorId, describedByIds } = useFieldIds(id, hint, error);
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [over, setOver] = useState(false);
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
      <div className="sa-upload__box">
        {/* The real file input sits over the dashed box, so it gets the
            keyboard focus, the tap and the dropped file, with no scripts. */}
        <span
          className={over ? "sa-upload__pick sa-upload__pick--over" : "sa-upload__pick"}
          onDragEnter={() => setOver(!disabled)}
          onDragLeave={() => setOver(false)}
          onDrop={() => setOver(false)}
        >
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
          <span className="sa-upload__zone">
            <IconUpload size={24} />
            <span className="sa-upload__words" id={`${controlId}-button`}>
              {over ? "Drop it here" : buttonLabel ?? (multiple ? "Choose files, or drop them here" : "Choose a file, or drop it here")}
            </span>
            {hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}
          </span>
        </span>
        <span className="sa-visually-hidden" id={statusId} aria-live="polite">
          {files.length === 0 ? "No file chosen" : files.length === 1 ? "1 file chosen" : `${files.length} files chosen`}
        </span>
      </div>
      {error ? <FieldError id={errorId}>{error}</FieldError> : null}
      {files.length > 0 ? (
        <ul className="sa-upload__list" aria-label="Chosen files">
          {files.map((f, i) => (
            <FileRow key={`${f.name}-${i}`} name={f.name} detail={sizeText(f.size)} image={f.type.startsWith("image/")} onRemove={() => remove(i)} {...stateOf?.(f)} />
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export interface FileRowProps {
  name: string;
  /** The line under the name: "1.2 MB". */
  detail?: ReactNode;
  /** A picture, so the row shows a picture icon rather than a page. */
  image?: boolean;
  /** How far the upload is, from 0 to 100. */
  progress?: number;
  /** What went wrong and what to do: "Not uploaded. Choose a PDF, JPG or PNG." */
  error?: ReactNode;
  onRemove?: () => void;
}

/** One file in a list: what it is, how it's going and a way to take it out. FileUpload uses it for its own list. */
export function FileRow({ name, detail, image, progress, error, onRemove }: FileRowProps) {
  const uploading = progress !== undefined && progress < 100 && !error;
  const Icon = image ? IconPhoto : IconDocument;
  const RemoveIcon = error ? IconDelete : IconClose;
  return (
    <li className="sa-upload__file">
      <span className="sa-upload__file-icon">
        <Icon size={20} />
      </span>
      <span className="sa-upload__file-name">
        {name}
        {uploading ? (
          <span className="sa-progress__track sa-upload__file-bar" role="progressbar" aria-label={`Uploading ${name}`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
            <span className="sa-progress__fill" style={{ display: "block", width: `${Math.max(0, progress)}%` }} />
          </span>
        ) : null}
        <span className={error ? "sa-upload__file-size sa-upload__file-size--error" : "sa-upload__file-size"}>{error ?? (uploading ? `Uploading, ${Math.round(progress)}%` : detail)}</span>
      </span>
      {onRemove ? (
        <button type="button" className="sa-upload__remove" onClick={onRemove} aria-label={`Remove ${name}`}>
          <RemoveIcon size={20} />
        </button>
      ) : null}
    </li>
  );
}

/** An https: or blob: address, or a path on the app's own site. Anything else is ignored. */
const isSafePicture = (url?: string) => !!url && (/^(https:\/\/|blob:)/i.test(url) || /^(\.{1,2}\/|\/(?!\/)|[^:/?#]+(\/|$))/.test(url));

export interface ChosenImageProps {
  /** The picture, such as URL.createObjectURL(file) or its address once uploaded. */
  src: string;
  /** What's in it: "Scouts around a campfire at dusk". */
  alt: string;
  /** Replace and Remove buttons. */
  children?: ReactNode;
}

/** A picture that has been chosen, as people will see it, with Replace and Remove under it. */
export function ChosenImage({ src, alt, children }: ChosenImageProps) {
  return (
    <div className="sa-chosen-image">
      {isSafePicture(src) ? <img className="sa-chosen-image__picture" src={src} alt={alt} /> : null}
      {children ? <div className="sa-chosen-image__actions">{children}</div> : null}
    </div>
  );
}
