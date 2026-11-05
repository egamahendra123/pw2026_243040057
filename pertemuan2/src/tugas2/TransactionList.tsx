interface Transaction {
  id: number;
  keterangan: string;
  nominal: number;
  jenis: string;
}

interface Props {
  transactions: Transaction[];
  onDelete: (id: number) => void;
}

function TransactionList({ transactions, onDelete }: Props) {
  if (transactions.length === 0) {
    return <p className="empty-msg">Belum ada transaksi saat ini.</p>;
  }

  return (
    <ul className="transaction-list">
      {transactions.map(trx => (
        <li key={trx.id} className="transaction-item">
          <span className="transaction-desc">{trx.keterangan}</span>
          
          <div className="transaction-right">
            <span className={trx.jenis === 'Pemasukan' ? 'amount-income' : 'amount-expense'}>
              {trx.jenis === 'Pemasukan' ? '+' : '-'} Rp {trx.nominal.toLocaleString('id-ID')}
            </span>
            <button className="btn-delete" onClick={() => onDelete(trx.id)}>
              Hapus
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TransactionList;