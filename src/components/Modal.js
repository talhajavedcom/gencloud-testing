const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-transparent bg-opacity-40 backdrop-blur-sm z-40"
        onClick={onClose}
        aria-label="Close modal backdrop"
      />
      {/* Modal Content */}
      <div className="relative z-50 w-full max-w-5xl" onClick={e => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export default Modal; 