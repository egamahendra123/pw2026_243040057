import { useState, useEffect } from 'react';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';

export interface Transaction {
  id: number;
  keterangan: string;
  nominal: number;
  jenis: string;
}

function FinanceApp() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const savedData = localStorage.getItem('catatanKeuangan');
    return savedData ? JSON.parse(savedData) : [];
  });

  useEffect(() => {
    localStorage.setItem('catatanKeuangan', JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTrx: Transaction) => {
    setTransactions([...transactions, newTrx]);
  };

  const handleDeleteTransaction = (id: number) => {
    setTransactions(transactions.filter(trx => trx.id !== id));
  };

  const calculateTotalBalance = () => {
    return transactions.reduce((total, trx) => {
      return trx.jenis === 'Pemasukan' ? total + trx.nominal : total - trx.nominal;
    }, 0);
  };

  return (
    <div className="app-container">
      <h2>Catatan Keuangan Mini</h2>
      <div className="balance">
        Rp {calculateTotalBalance().toLocaleString('id-ID')}
      </div>
      
      <TransactionForm onAddTransaction={handleAddTransaction} />
      <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />
    </div>
  );
}

export default FinanceApp;