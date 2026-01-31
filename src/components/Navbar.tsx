import logo from "../assets/logo.png";
import { CiSettings } from "react-icons/ci";
import { IoRefresh } from "react-icons/io5";
import { ConnectButton } from "@rainbow-me/rainbowkit";

const Navbar = () => {
  return (
    <nav className="w-full h-[64px] bg-[#131315] border-b border-[#1f1f23]">
      <div className="max-w-7xl mx-auto h-full px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="w-10 h-10 object-contain" />
          <h1 className="text-gray-300">Seismic</h1>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Icons – hidden on very small screens if needed */}
          <button className="hidden sm:flex items-center justify-center w-9 h-9 rounded-lg hover:bg-[#1f1f23] transition">
            <IoRefresh className="text-gray-300 text-xl" />
          </button>

          <button className="hidden sm:flex items-center justify-center w-9 h-9 rounded-lg hover:bg-[#1f1f23] transition">
            <CiSettings className="text-gray-300 text-xl" />
          </button>

          {/* Connect Wallet */}
          <button className=" text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition">
            <ConnectButton />
            {/* Connect Wallet */}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
