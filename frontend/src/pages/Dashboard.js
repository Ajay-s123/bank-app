import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bankService } from '../services/api';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('balance');
  const [balance, setBalance] = useState('0.00');
  const [accountDetails, setAccountDetails] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [amount, setAmount] = useState('');
  const [toAccount, setToAccount] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const username = localStorage.getItem('username');
  const accountNumber = localStorage.getItem('account_number');

  useEffect(() => {
    fetchBalance();
  }, []);

  const fetchBalance = async () => {
    try {
      const response = await bankService.getBalance();
      setBalance(response.data.balance);
    } catch (err) {
      console.error('Error fetching balance:', err);
    }
  };

  const fetchAccountDetails = async () => {
    try {
      const response = await bankService.getAccountDetails();
      setAccountDetails(response.data);
    } catch (err) {
      setError('Error fetching account details');
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await bankService.getTransactions();
      setTransactions(response.data);
    } catch (err) {
      setError('Error fetching transactions');
    }
  };

  const handleDeposit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const response = await bankService.deposit(amount);
      setMessage(response.data.message);
      setBalance(response.data.balance);
      setAmount('');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Deposit failed');
    }
  };

  const handleWithdraw = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const response = await bankService.withdraw(amount);
      setMessage(response.data.message);
      setBalance(response.data.balance);
      setAmount('');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Withdrawal failed');
    }
  };

  const handleTransfer = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const response = await bankService.transfer(toAccount, amount);
      setMessage(response.data.message);
      setBalance(response.data.balance);
      setAmount('');
      setToAccount('');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.error || 'Transfer failed');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const handleSectionChange = (section) => {
    setActiveSection(section);
    setMessage('');
    setError('');
    if (section === 'account') fetchAccountDetails();
    if (section === 'history') fetchTransactions();
  };

  const renderContent = () => {
    switch (activeSection) {
      case 'balance':
        return (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Account Balance</h2>
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-8 text-white">
              <p className="text-lg mb-2">Current Balance</p>
              <p className="text-5xl font-bold">₹{balance}</p>
              <p className="text-sm mt-4">Account: {accountNumber}</p>
            </div>
          </div>
        );

      case 'deposit':
        return (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Deposit Money</h2>
            <form onSubmit={handleDeposit} className="space-y-4">
              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="1"
                step="0.01"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition"
              >
                Deposit
              </button>
            </form>
            {message && <div className="mt-4 bg-green-100 text-green-700 p-3 rounded-lg">{message}</div>}
            {error && <div className="mt-4 bg-red-100 text-red-700 p-3 rounded-lg">{error}</div>}
          </div>
        );

      case 'withdraw':
        return (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Withdraw Money</h2>
            <form onSubmit={handleWithdraw} className="space-y-4">
              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="1"
                step="0.01"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
              >
                Withdraw
              </button>
            </form>
            {message && <div className="mt-4 bg-green-100 text-green-700 p-3 rounded-lg">{message}</div>}
            {error && <div className="mt-4 bg-red-100 text-red-700 p-3 rounded-lg">{error}</div>}
          </div>
        );

      case 'transfer':
        return (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Transfer Money</h2>
            <form onSubmit={handleTransfer} className="space-y-4">
              <input
                type="text"
                placeholder="Recipient Account Number"
                value={toAccount}
                onChange={(e) => setToAccount(e.target.value)}
                required
                maxLength="10"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
                min="1"
                step="0.01"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
              >
                Transfer
              </button>
            </form>
            {message && <div className="mt-4 bg-green-100 text-green-700 p-3 rounded-lg">{message}</div>}
            {error && <div className="mt-4 bg-red-100 text-red-700 p-3 rounded-lg">{error}</div>}
          </div>
        );

      case 'history':
        return (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Transaction History</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {transactions.length === 0 ? (
                <p className="text-gray-500">No transactions yet</p>
              ) : (
                transactions.map((txn, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-semibold text-gray-800">{txn.transaction_type}</p>
                        <p className="text-sm text-gray-600">{txn.description}</p>
                        <p className="text-xs text-gray-500">{new Date(txn.timestamp).toLocaleString()}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-lg font-bold ${txn.transaction_type.includes('IN') || txn.transaction_type === 'DEPOSIT' ? 'text-green-600' : 'text-red-600'}`}>
                          {txn.transaction_type.includes('IN') || txn.transaction_type === 'DEPOSIT' ? '+' : '-'}₹{txn.amount}
                        </p>
                        <p className="text-sm text-gray-600">Balance: ₹{txn.balance_after}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        );

      case 'account':
        return (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Account Details</h2>
            {accountDetails ? (
              <div className="space-y-4">
                <div className="border-b pb-3">
                  <p className="text-gray-600">Full Name</p>
                  <p className="text-xl font-semibold">{accountDetails.full_name}</p>
                </div>
                <div className="border-b pb-3">
                  <p className="text-gray-600">Username</p>
                  <p className="text-xl font-semibold">{accountDetails.username}</p>
                </div>
                <div className="border-b pb-3">
                  <p className="text-gray-600">Account Number</p>
                  <p className="text-xl font-semibold">{accountDetails.account_number}</p>
                </div>
                <div className="border-b pb-3">
                  <p className="text-gray-600">Email</p>
                  <p className="text-xl font-semibold">{accountDetails.email}</p>
                </div>
                <div className="border-b pb-3">
                  <p className="text-gray-600">Phone</p>
                  <p className="text-xl font-semibold">{accountDetails.phone}</p>
                </div>
                <div className="border-b pb-3">
                  <p className="text-gray-600">Address</p>
                  <p className="text-xl font-semibold">{accountDetails.address}</p>
                </div>
                <div className="border-b pb-3">
                  <p className="text-gray-600">Balance</p>
                  <p className="text-xl font-semibold text-green-600">₹{accountDetails.balance}</p>
                </div>
              </div>
            ) : (
              <p className="text-gray-500">Loading...</p>
            )}
          </div>
        );

      case 'chat':
        return (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Chat with AI Bot</h2>
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-8 text-center text-white">
              <div className="mb-6">
                <p className="text-2xl mb-2">🤖 AI Banking Assistant</p>
                <p className="text-lg mb-6">Get instant help with your banking queries!</p>
              </div>
              <button
                onClick={() => window.open('https://ajay-2004-ai-text-app.hf.space', '_blank')}
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition shadow-lg"
              >
                🚀 Open AI Chat Bot
              </button>
              <p className="text-sm mt-4 opacity-80">Opens in a new tab</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Left Sidebar */}
      <div className="w-64 bg-gradient-to-b from-blue-600 to-purple-700 text-white p-6 flex flex-col">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">🏦 Banking App</h1>
          <p className="text-sm text-blue-200 mt-1">Welcome, {username}</p>
        </div>

        <nav className="flex-1 space-y-2">
          <button
            onClick={() => handleSectionChange('balance')}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${activeSection === 'balance' ? 'bg-white text-blue-600' : 'hover:bg-blue-500'}`}
          >
            💰 Check Balance
          </button>
          <button
            onClick={() => handleSectionChange('deposit')}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${activeSection === 'deposit' ? 'bg-white text-blue-600' : 'hover:bg-blue-500'}`}
          >
            ⬇️ Deposit
          </button>
          <button
            onClick={() => handleSectionChange('withdraw')}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${activeSection === 'withdraw' ? 'bg-white text-blue-600' : 'hover:bg-blue-500'}`}
          >
            ⬆️ Withdraw
          </button>
          <button
            onClick={() => handleSectionChange('transfer')}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${activeSection === 'transfer' ? 'bg-white text-blue-600' : 'hover:bg-blue-500'}`}
          >
            💸 Transfer
          </button>
          <button
            onClick={() => handleSectionChange('history')}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${activeSection === 'history' ? 'bg-white text-blue-600' : 'hover:bg-blue-500'}`}
          >
            📜 Transaction History
          </button>
          <button
            onClick={() => handleSectionChange('account')}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${activeSection === 'account' ? 'bg-white text-blue-600' : 'hover:bg-blue-500'}`}
          >
            👤 Account Details
          </button>
          <button
            onClick={() => handleSectionChange('chat')}
            className={`w-full text-left px-4 py-3 rounded-lg transition ${activeSection === 'chat' ? 'bg-white text-blue-600' : 'hover:bg-blue-500'}`}
          >
            🤖 AI Chat Bot
          </button>
        </nav>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 px-4 py-3 rounded-lg transition mt-4"
        >
          🚪 Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {renderContent()}
      </div>
    </div>
  );
};

export default Dashboard;
