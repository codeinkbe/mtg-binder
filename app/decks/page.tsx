import DeckOverview from "@/components/DeckOverview";
import Sidebar from "@/components/Sidebar";

export default function MyDecksPage() {
    return (
        <div className="flex">
            <div className="w-80">
                <Sidebar />
            </div>
            <div className="flex-1">
                <DeckOverview />
            </div>
        </div>
    );
}