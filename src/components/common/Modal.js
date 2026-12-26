import React, { useEffect, useRef } from "react";

const Modal = ({ title, onClose, children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    // React runs this twice in development; reopening would blur the first field
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="w-[calc(100%-2rem)] max-w-xl rounded-lg p-6 text-ink backdrop:bg-black/60"
    >
      <h2 id="modal-title" className="mb-5 text-2xl font-bold">
        {title}
      </h2>
      {children}
    </dialog>
  );
};

export default Modal;
