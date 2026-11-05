import react from "react";

type KartuProps = {
  judul: string;
  children: React.ReactNode;
};

function Kartu({ judul, children }: KartuProps) {
  return (
    <div className="kartu">
      <h2>{judul}</h2>
      <div>{children}</div>
    </div>
  );
}

export default Kartu;