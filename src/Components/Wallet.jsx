import React, { useEffect, useState } from "react";
import axios from "axios";

const Wallet = () => {
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState("");

  useEffect(() => {
    fetchWallet();
  }, []);

  const fetchWallet = async () => {
    try {
      const res = await axios.get("http://localhost:3000/wallet");
      setBalance(res.data.balance);

      const tx = await axios.get("http://localhost:3000/transactions");
      setTransactions(tx.data);
    } catch (err) {
      console.log(err);
    }
  };

  // Add Money
  const addMoney = async () => {
    if (!amount) return;

    const newBalance = balance + Number(amount);

    await axios.put("http://localhost:3000/wallet", {
      balance: newBalance,
    });

    await axios.post("http://localhost:3000/transactions", {
      type: "Credit",
      amount: Number(amount),
      date: new Date().toISOString(),
    });

    setAmount("");
    fetchWallet();
  };

  // Withdraw Money
  const withdrawMoney = async () => {
    if (!amount || amount > balance) {
      alert("Insufficient balance ❌");
      return;
    }

    const newBalance = balance - Number(amount);

    await axios.put("http://localhost:3000/wallet", {
      balance: newBalance,
    });

    await axios.post("http://localhost:3000/transactions", {
      type: "Debit",
      amount: Number(amount),
      date: new Date().toISOString(),
    });

    setAmount("");
    fetchWallet();
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 sm:px-6 md:px-8 py-4">

      {/* Header */}
      <div className="max-w-6xl mx-auto mb-6">
        <h1 className="text-2xl sm:text-2xl text-indigo-600">
          Wallet 💰
        </h1>
        <p className="text-gray-500">
          Manage your funds securely
        </p>
      </div>

      {/* Balance Card */}
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow p-6 mb-6 text-center">
        <h2 className="text-gray-500 text-sm">Available Balance</h2>
        <p className="text-xl sm:text-xl font-bold text-indigo-600 mt-2">
          ₹{balance}
        </p>
      </div>

      {/* Actions */}
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow p-4 sm:p-6 mb-6">

        <div className="flex flex-col sm:flex-row gap-4">

          <input
            type="number"
            placeholder="Enter Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="flex-1 px-3 py-2 border rounded-xl"
          />

          <button
            onClick={addMoney}
            className="px-2 py-1 bg-green-600 text-white rounded-xl hover:bg-green-700"
          >
            Add money
          </button>

          <button
            onClick={withdrawMoney}
            className="px-3 py-2 bg-red-500 text-white rounded-xl hover:bg-red-600"
          >
            Withdraw
          </button>

        </div>
      </div>

      {/* Transactions */}
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow overflow-x-auto">

        <h3 className="p-4 font-semibold text-gray-700 border-b">
          Transaction History
        </h3>

        <table className="min-w-full text-sm text-gray-700">

          <thead className="bg-indigo-600 text-white text-xs uppercase">
            <tr>
              <th className="px-4 py-3 text-center">Type</th>
              <th className="px-4 py-3 text-center">Amount</th>
              <th className="px-4 py-3 text-center">Date</th>
            </tr>
          </thead>

          <tbody className="divide-y">

            {transactions.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50">

                <td
                  className={`px-4 py-3 font-semibold ${
                    tx.type === "Credit"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {tx.type}
                </td>

                <td className="px-4 py-3 text-center">
                  ₹{tx.amount}
                </td>

                <td className="px-4 py-3 text-center">
                  {tx.date.slice(0, 10)}
                </td>

              </tr>
            ))}

          </tbody>
        </table>

      </div>

    </div>
  );
};

export default Wallet;