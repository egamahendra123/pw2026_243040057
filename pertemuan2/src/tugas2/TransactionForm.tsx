import { useState } from 'react';

interface Transaction {
  id: number;
  keterangan: string;
  nominal: number;
  jenis: string;
}

interface Props {
  onAddTransaction: (trx: Transaction) => void;
}

function TransactionForm({ onAddTransaction }: Props) {
  const [keterangan, setKeterangan] = useState<string>('');
  const [nominal, setNominal] = useState<string>('');
  const [jenis, setJenis] = useState<string>('Pemasukan');

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!keterangan || !nominal) return;
    
    onAddTransaction({
      id: Date.now(),
      keterangan,
      nominal: Number(nominal), 
      jenis
    });

    setKeterangan('');
    setNominal('');
    setJenis('Pemasukan');
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <input 
        type="text" 
        placeholder="Keterangan transaksi..." 
        value={keterangan} 
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setKeterangan(e.target.value)} 
        required 
        className="input-field"
      />
      <input 
        type="number" 
        placeholder="Nominal (Misal: 20000)" 
        value={nominal} 
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setNominal(e.target.value)} 
        required 
        className="input-field"
      />
      <select 
        value={jenis} 
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setJenis(e.target.value)} 
        className="input-field"
      >
        <option value="Pemasukan">Pemasukan (+)</option>
        <option value="Pengeluaran">Pengeluaran (-)</option>
      </select>
      <button type="submit" className="btn-submit">
        Tambah Transaksi
      </button>
    </form>
  );
}

export default TransactionForm;