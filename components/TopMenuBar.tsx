
import Link from "next/link";

export default function TopMenuBar() {
  return (
    <div className="flex justify-between items-center h-20 bg-amber-500 w-full p-4">
      <Link href="/">
        <h1 className="text-2xl font-bold">MTG Card Binder</h1>
      </Link>
      <div className="flex gap-2">
        <Link href="/decks">
          <button>My Decks</button>
        </Link>
        <Link href="/collections">
          <button>Collections</button>
        </Link>
        <Link href="/json">
          <button>JSON</button>
        </Link>
      </div>
    </div>
  );
}
