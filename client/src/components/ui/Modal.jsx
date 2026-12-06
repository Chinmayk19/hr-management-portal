import { useEffect, useRef, useId } from "react";
import { X } from "lucide-react";
import { cn } from "../../utils/cn";

const sizes = {
  sm: "max-w-sm",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
};

const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  size = "md",
  isSubmitting = false,
}) => {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleClose = () => {
    if (!isSubmitting) {
      onClose();
    }
  };

  const handleCancel = (event) => {
    event.preventDefault();
    handleClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={handleCancel}
      className={cn(
        "fixed inset-0 m-auto w-[calc(100%-2rem)]",
        "max-h-[90dvh] overflow-hidden rounded-xl",
        "border border-border bg-surface text-text-primary",
        "p-0 shadow-xl backdrop:bg-black/50",
        sizes[size]
      )}
    >
      <div className="flex max-h-[90dvh] flex-col">
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border p-5">
          <div>
            <h2
              id={titleId}
              className="text-lg font-semibold"
            >
              {title}
            </h2>

            {description && (
              <p
                id={descriptionId}
                className="mt-1 text-sm text-text-secondary"
              >
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            aria-label="Close modal"
            onClick={handleClose}
            disabled={isSubmitting}
            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-text-secondary hover:bg-background disabled:cursor-not-allowed disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        <div className="overflow-y-auto p-5">
          {isOpen && children}
        </div>
      </div>
    </dialog>
  );
};

export default Modal;