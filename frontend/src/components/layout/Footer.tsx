export const Footer = () => {
  return (
    <footer className="bg-white border-t border-neutral-100 mt-auto">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
              <span className="font-mono font-bold text-neutral-800 tracking-tighter text-lg">
                FLIGHT-TRACKER
              </span>
            </div>
            <p className="text-xs text-neutral-400">
              © {new Date().getFullYear()} FlightTracker Inc. All rights
              reserved.
            </p>
          </div>

          <div className="flex gap-6 text-xs font-bold text-neutral-500 uppercase tracking-wide">
            <a href="#" className="hover:text-neutral-800 transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-neutral-800 transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-neutral-800 transition-colors">
              Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
