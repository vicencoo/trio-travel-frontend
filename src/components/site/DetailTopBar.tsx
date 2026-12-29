import { Link } from "react-router-dom";
import { ArrowLeft, Share2 } from "@/icons";

type DetailTopBarProps = {
  backTo: string;
  backLabel: string;
  onShare: () => void;
};

// Back link + share button above the gallery on every detail page
export const DetailTopBar = ({
  backTo,
  backLabel,
  onShare,
}: DetailTopBarProps) => (
  <div className="flex items-center justify-between gap-3">
    <Link
      to={backTo}
      className="group inline-flex items-center gap-2 text-sm font-semibold text-ink-600 transition-colors hover:text-ink"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white ring-1 ring-ink/10 transition-transform duration-300 group-hover:-translate-x-0.5">
        <ArrowLeft size={16} />
      </span>
      {backLabel}
    </Link>
    <button
      type="button"
      onClick={onShare}
      className="btn btn-outline btn-sm h-9 px-4"
    >
      <Share2 size={15} />
      <span className="hidden sm:inline">Shpërndaj</span>
    </button>
  </div>
);
