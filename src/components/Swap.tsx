import { MdOutlineKeyboardArrowDown } from "react-icons/md";
import { FaPlus } from "react-icons/fa";
import { CgArrowsExchangeAltV } from "react-icons/cg";

const Swap = () => {
  return (
    <div className="min-h-screen bg-[#131315] flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-[#1f1f20] border border-[#28282a] rounded-xl p-4 space-y-4 text-[#b1a9ae]">
        {/* FROM */}
        <div className="bg-[#18181a] rounded-xl p-4 space-y-3 border border-[#28282a]">
          <div className="flex justify-between text-sm">
            <span className="font-semibold">From</span>
            <span>Balance: 0.00</span>
          </div>

          <div className="flex items-center justify-between">
            <input
              type="number"
              placeholder="0.0"
              className="bg-transparent text-2xl outline-none w-2/3"
            />

            <button className="flex items-center gap-1 bg-[#2a2a2d] px-3 py-1.5 rounded-lg text-sm hover:bg-[#333336] transition">
              ETH
              <MdOutlineKeyboardArrowDown />
            </button>
          </div>

          <div className="flex justify-between items-center text-sm">
            <span>~$0.00</span>
            <button className="bg-[#42363e] text-[#cd97b0] font-semibold px-2 py-1 rounded-md text-xs">
              MAX
            </button>
          </div>
        </div>

        {/* SWAP ICON */}
        <div className="flex justify-center">
          <button className="w-10 h-10 rounded-full bg-[#1f1f20] border border-[#28282a] flex items-center justify-center hover:bg-[#2a2a2d] transition">
            <CgArrowsExchangeAltV className="text-xl" />
          </button>
        </div>

        {/* TO */}
        <div className="bg-[#18181a] rounded-xl p-4 space-y-3 border border-[#28282a]">
          <div className="flex justify-between text-sm">
            <span className="font-semibold">To</span>
            <span>Balance: 0.00</span>
          </div>

          <div className="flex items-center justify-between">
            <input
              type="text"
              placeholder="0.0"
              disabled
              className="bg-transparent text-2xl outline-none w-2/3 opacity-50"
            />

            <button className="flex items-center gap-1 bg-[#2a2a2d] px-3 py-1.5 rounded-lg text-sm hover:bg-[#333336] transition">
              <FaPlus />
              Select
            </button>
          </div>

          <div className="flex justify-between items-center text-sm">
            <span>~$0.00</span>
            <span className="text-xs text-gray-500">Estimated</span>
          </div>
        </div>

        {/* SWAP BUTTON */}
        <button className="w-full bg-[#876878] text-white py-3 rounded-xl font-semibold hover:opacity-90 transition">
          Swap
        </button>
      </div>
    </div>
  );
};

export default Swap;
