import { FormEvent, useId, useRef, useState } from "react";
import {
  FiAlertCircle,
  FiCheck,
  FiMessageSquare,
  FiSend,
  FiX,
} from "react-icons/fi";
import {
  FEEDBACK_MAX_LENGTH,
  FEEDBACK_NAME_MAX_LENGTH,
} from "../../lib/constants";
import { FOCUS_RING, NAV_ICON_BUTTON, PRIMARY_BUTTON } from "../../lib/styles";

type Status = "idle" | "sending" | "sent" | "error";

// Keep in sync with the `.feedback-dialog.is-closing` animation in globals.css.
const CLOSE_MS = 160;

const FIELD = `w-full rounded-lg border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-black/30
  px-3.5 text-base text-black dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500
  outline-none duration-200 focus:border-primary focus:bg-white dark:focus:bg-black/50
  focus:ring-4 focus:ring-primary/15 disabled:opacity-60`;

const FIELD_LABEL = "text-sm font-semibold text-gray-700 dark:text-gray-200";

const GHOST_BUTTON = `inline-flex h-10 items-center justify-center rounded-lg px-4 text-base font-semibold
  text-gray-600 dark:text-gray-300 duration-200 md:hover:bg-gray-100 md:dark:hover:bg-gray-800
  md:hover:text-black md:dark:hover:text-white ${FOCUS_RING}`;

/** The nav's feedback button, and the modal it opens. */
export const Feedback = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const nameField = useRef<HTMLInputElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const titleId = useId();
  const descriptionId = useId();
  const nameId = useId();
  const fieldId = useId();

  const open = () => {
    dialog.current?.showModal();
    // The page behind shouldn't scroll while the modal is up.
    document.documentElement.style.overflow = "hidden";
    // Start at the name, unless it's already filled in from last time.
    (name.trim() ? field : nameField).current?.focus();
  };
  // Play the closing animation, then really close. Every way out (buttons,
  // Escape, a click outside) comes through here.
  const close = () => {
    const el = dialog.current;
    if (!el?.open || el.classList.contains("is-closing")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.close();
      return;
    }
    el.classList.add("is-closing");
    setTimeout(() => {
      el.classList.remove("is-closing");
      el.close();
    }, CLOSE_MS);
  };

  const send = async (e?: FormEvent) => {
    e?.preventDefault();
    if (!message.trim() || status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, message }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(
          body?.error ?? "Couldn't send your feedback. Please try again.",
        );
      }
      // Keep the name for next time, just clear the message.
      setMessage("");
      setStatus("sent");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Couldn't send your feedback. Please try again.",
      );
      setStatus("error");
    }
  };

  const nearLimit = message.length > FEEDBACK_MAX_LENGTH - 200;

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Send feedback"
        title="Send feedback"
        aria-haspopup="dialog"
        className={NAV_ICON_BUTTON}
      >
        <FiMessageSquare
          aria-hidden
          className="text-base duration-150 md:hover:scale-110"
        />
      </button>

      <dialog
        ref={dialog}
        aria-labelledby={titleId}
        aria-describedby={status === "sent" ? descriptionId : undefined}
        // Escape would close at once; animate it like the other ways out.
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClose={() => {
          document.documentElement.style.overflow = "";
          // Back to the form for next time, unless a send is still going.
          setStatus((s) => (s === "sending" ? s : "idle"));
        }}
        // A click on the backdrop lands on the dialog itself, not its panel.
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="feedback-dialog w-[calc(100%-2rem)] max-w-md overflow-hidden rounded-2xl border
        border-gray-200 dark:border-gray-800 bg-white dark:bg-[#10161a] p-0 text-black dark:text-white
        shadow-2xl shadow-black/20 dark:shadow-black/60"
      >
        {status === "sent" ? (
          <div
            role="status"
            className="flex flex-col items-center px-6 pb-8 pt-10 text-center"
          >
            <span className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <FiCheck aria-hidden className="text-2xl" strokeWidth={3} />
            </span>
            <h2 id={titleId} className="text-xl font-bold">
              Thanks for the feedback!
            </h2>
            <p
              id={descriptionId}
              className="mt-2 max-w-xs text-sm text-gray-500 dark:text-gray-400"
            >
              Your message has been sent.
            </p>
            {/* The form, and the field that had focus, are gone: land on Close. */}
            <button
              type="button"
              autoFocus
              onClick={close}
              className={`${GHOST_BUTTON} mt-6`}
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={send}>
            {/* Header */}
            <div className="flex items-center gap-3 px-6 pt-6">
              <h2
                id={titleId}
                className="min-w-0 flex-1 text-xl font-bold leading-tight"
              >
                Send feedback
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className={`-mr-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg
                text-gray-400 duration-200 md:hover:bg-gray-100 md:dark:hover:bg-gray-800
                md:hover:text-black md:dark:hover:text-white ${FOCUS_RING}`}
              >
                <FiX aria-hidden className="text-lg" />
              </button>
            </div>

            {/* Fields */}
            <div className="flex flex-col gap-4 px-6 py-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor={nameId} className={FIELD_LABEL}>
                  Name{" "}
                  <span className="font-normal text-gray-400 dark:text-gray-500">
                    (optional)
                  </span>
                </label>
                <input
                  ref={nameField}
                  id={nameId}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={FEEDBACK_NAME_MAX_LENGTH}
                  autoComplete="name"
                  disabled={status === "sending"}
                  placeholder="Nicholas Njoki"
                  className={`${FIELD} h-11`}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor={fieldId} className={FIELD_LABEL}>
                    Feedback
                  </label>
                  <span
                    aria-hidden
                    className={`text-xs tabular-nums ${
                      nearLimit
                        ? "font-semibold text-amber-600 dark:text-amber-400"
                        : "text-gray-400 dark:text-gray-500"
                    }`}
                  >
                    {message.length} / {FEEDBACK_MAX_LENGTH}
                  </span>
                </div>
                <textarea
                  ref={field}
                  id={fieldId}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status === "error") setStatus("idle");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send();
                  }}
                  maxLength={FEEDBACK_MAX_LENGTH}
                  rows={5}
                  required
                  disabled={status === "sending"}
                  placeholder="What's working, what isn't?"
                  className={`${FIELD} resize-none py-3 leading-relaxed`}
                />
              </div>

              {status === "error" ? (
                <p
                  role="alert"
                  className="flex items-start gap-2 rounded-lg bg-red-500/10 px-3.5 py-2.5 text-sm
                  font-medium text-red-700 dark:text-red-300"
                >
                  <FiAlertCircle aria-hidden className="mt-0.5 shrink-0" />
                  {error}
                </p>
              ) : null}
            </div>

            {/* Footer */}
            <div
              className="flex items-center justify-end gap-3 border-t border-gray-100
              dark:border-gray-800 bg-gray-50/80 dark:bg-black/20 px-6 py-4"
            >
              <div className="flex gap-2">
                <button type="button" onClick={close} className={GHOST_BUTTON}>
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!message.trim() || status === "sending"}
                  className={`${PRIMARY_BUTTON} !px-4`}
                >
                  {status === "sending" ? "Sending…" : "Send"}
                  <FiSend aria-hidden className="ml-2" />
                </button>
              </div>
            </div>
          </form>
        )}
      </dialog>
    </>
  );
};
