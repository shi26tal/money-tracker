import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { createTransaction } from "../../services/transactionService";
import type {
  CreateTransactionInput,
  TransactionType,
} from "../../types/transctionType";
import { expenseCategories, incomeCategories } from "./tranasactionCategories";
import Button from "../Button";
import { getUserCustomCategories, type CustomCategory } from "../../services/categoryService";

type TransactionFormProps = {
  onSuccess: () => void;
};

const TransactionForm = ({ onSuccess }: TransactionFormProps) => {
  const [type, setType] = useState<TransactionType>("expense");
  
  // Store custom categories fetched from Firestore.
  const [customCategories, setCustomCategories] = useState<
    CustomCategory[]
  >([]);

  // Display custom categories only for expenses.
  const categories = type === "expense" ? [...expenseCategories,...customCategories.map((item)=> item.name)] : incomeCategories


  const [category, setCategory] = useState(categories[0]);
  
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [merchant, setMerchant] = useState("");

  const [loading, setLoading] = useState(false);

  const { user } = useAuth();

  useEffect(()=>{
    const fetchCustomCategories = async()=> {
      if (!user) return

      try {
        const categories = await getUserCustomCategories(user.uid,"expense")

        setCustomCategories(categories)
      } catch (error) {
        console.error("Error fetching custom categories", error)
      }
    }

    fetchCustomCategories()
  },[user])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // trim() remove sthe white space
    if (!title.trim()) {
      alert("Please enter a tranaction title");
      return;
    }
    if (!amount || Number(amount) <= 0) {
      alert("Please enter valid number");
      return;
    }
    if (!date) {
      alert("Please select a date");
      return;
    }
    if (!merchant.trim()) {
      alert("Please enter a merchant");
      return;
    }
    if (!user) {
      alert("Please log in first");
      return;
    }

    const transactionData: CreateTransactionInput = {
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date: new Date(`${date}T00:00:00`),
      merchant: merchant.trim(),
    };

    setLoading(true);

    try {
      // service - createTranaction(userId, data)
      await createTransaction(user.uid, transactionData);

      //   This means the form tells its parent that saving succeeded. The parent can then close the modal.
      onSuccess();

      alert("Transaction added successfully!");

      // Reset form
      setType("expense");
      setCategory(expenseCategories[0]);
      setTitle("");
      setAmount("");
      setDate(new Date().toISOString().split("T")[0]);
      setMerchant("");
    } catch (error) {
      console.error("Error saving transaction:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl border border-gray-200"
    >
      <h2 className="text-xl font-semibold mb-5">Add Transaction</h2>

      <div className="flex gap-3 mb-6">
        <button
          type="button"
          onClick={() => {
            setType("expense");
            setCategory(expenseCategories[0]);
          }}
          className={`flex-1 py-2 rounded-lg ${
            type === "expense"
              ? "bg-red-100 text-red-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          Expense
        </button>

        <button
          type="button"
          onClick={() => {
            setType("income");
            setCategory(incomeCategories[0]);
          }}
          className={`flex-1 py-2 rounded-lg ${
            type === "income"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          Income
        </button>
      </div>

      {/* drop down categories */}
      <div className="mb-5">
        <label className="block text-sm font-medium mb-2">Category</label>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      {/* title */}
      <div className="mb-5">
        <label className="block text-sm font-medium mb-2">Title</label>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Monthly salary, Lunch"
          className="w-full border border-gray-300 rounded-lg p-3"
        />
      </div>

      {/* merchant */}
      <div className="mb-5">
        <label htmlFor="merchant" className="block text-sm font-medium mb-2">
          Merchant
        </label>

        <input
          id="merchant"
          type="text"
          value={merchant}
          onChange={(e) => setMerchant(e.target.value)}
          placeholder="e.g. Bhatbhateni"
          className="w-full border border-gray-300 rounded-lg p-3"
          required
        />
      </div>

      {/* amount */}
      <div className="mb-5">
        <label className="block text-sm font-medium mb-2">Amount (NPR)</label>

        <input
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="0"
          step="0.01"
          placeholder="Enter amount"
          className="w-full border border-gray-300 rounded-lg p-3"
        />
      </div>

      {/* date */}

      <div className="mb-5">
        <label className="block text-sm font-medium mb-2">Date</label>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-3"
        />
      </div>

      <Button
        disabled={loading}
        type="submit"
        label={loading ? "Saving..." : "Save Transaction"}
        variant="primary"
        className="w-full"
      ></Button>
    </form>
  );
};

export default TransactionForm;
