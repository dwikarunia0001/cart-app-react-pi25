import Image from "next/image";
import Navbar from "./navbar";

export default function Home() {
  return (
    <div className="min-h-screen mx-30">
      <Navbar totalItems={0} />
    </div>
  );
}
