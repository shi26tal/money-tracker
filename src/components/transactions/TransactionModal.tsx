import TransactionForm from "./TransactionForm";

type TransactionModalProps = {
  onClose: () => void;
  onSuccess: ()=> void
};

const TransactionModal = ({ onClose,onSuccess }: TransactionModalProps) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-white"
        role="dialog"
        aria-modal="true"
        aria-labelledby="transaction-modal-title"
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-10 text-gray-500 hover:text-gray-800"
          aria-label="Close modal"
        >
          ✕
        </button>

        <TransactionForm onSuccess={()=> {
            onSuccess()
            onClose()
        }} />
      </div>
    </div>
  );
};

export default TransactionModal;


// User submits TransactionForm
// createTransaction() saves to Firestore
// onSuccess() calls onClose()
// Modal closes