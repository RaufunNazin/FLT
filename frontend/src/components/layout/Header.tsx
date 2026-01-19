import { PlaneIcon } from "../ui/Icons";

export const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-neutral-100">
      <div className="container mx-auto px-4 h-16 max-w-6xl flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-neutral-900 rounded-lg flex items-center justify-center text-white">
            <PlaneIcon className="w-5 h-5" />
          </div>
          <span className="font-mono font-bold text-neutral-800 tracking-tighter text-xl">
            FLIGHT-TRACKER
          </span>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-sm font-bold text-neutral-500 hover:text-neutral-800 transition">
            SUPPORT
          </button>
          <button className="text-sm font-bold bg-neutral-100 hover:bg-neutral-200 text-neutral-800 px-4 py-2 rounded-lg transition">
            SIGN IN
          </button>
        </div>
      </div>
    </header>
  );
};
