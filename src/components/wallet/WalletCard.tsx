'use client'

import { useEffect, useState } from 'react'

export default function WalletCard() {
  const handleAction = async (type: 'deposit' | 'withdraw') => {
    const amount = window.prompt(`Enter amount to ${type}:`, '10000')
    if (!amount || isNaN(Number(amount))) return;

    try {
      const res = await fetch(`/api/wallet/${type}`, {
        method: 'POST',
        body: JSON.stringify({ amount: Number(amount), description: `Manual ${type}` }),
        headers: { 'Content-Type': 'application/json' }
      })
      const data = await res.json()
      if (data.error) alert(data.error)
      else {
        alert(`${type.charAt(0).toUpperCase() + type.slice(1)} successful!`)
        fetchBalance()
      }
    } catch (e) { alert('Failed to process transaction') }
  }
  const [balance, setBalance] = useState<number | null>(null)

  const fetchBalance = () => {
    fetch('/api/wallet')
      .then(res => res.json())
      .then(data => setBalance(data.balance))
      .catch(console.error)
  }

  useEffect(() => {
    fetchBalance()
    // Refresh every 10 seconds
    const interval = setInterval(fetchBalance, 10000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="p-6 border rounded-xl bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-lg">
      <h2 className="text-sm font-medium opacity-80 uppercase tracking-wider">Virtual Balance</h2>
      <p className="text-4xl font-bold mt-2">
        ₹{balance !== null ? balance.toLocaleString() : '---'}
      </p>
      <div className="mt-6 flex gap-3">
        <button className="flex-1 py-2 px-4 bg-white/20 hover:bg-white/30 rounded-lg text-sm transition-colors" onClick={() => handleAction('deposit')}>
          Deposit
        </button>
        <button className="flex-1 py-2 px-4 bg-white/10 hover:bg-white/20 rounded-lg text-sm transition-colors" onClick={() => handleAction('withdraw')}>
          Withdraw
        </button>
      </div>
    </div>
  )
}
