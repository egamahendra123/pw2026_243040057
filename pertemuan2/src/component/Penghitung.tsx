import { useState } from "react"
import Kartu from "./kartu"

function Penghitung() {
    const [jumlah, setJumlah] = useState(0)

    function tambah() {
        setJumlah(jumlah + 1)
    }

    function ulangi() {
        setJumlah(0)
    }

    return (
        <Kartu judul="Menghitung klik">
            <p>Jumlah: {jumlah}</p>
            {jumlah > 0 && <p>Keren nih sudah banyak klik</p>}
            <div className="baris">
                <button onClick={tambah}>Tambah</button>
                <button onClick={ulangi}>Ulangi</button>
            </div>
        </Kartu>
    )
}

export default Penghitung