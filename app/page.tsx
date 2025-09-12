import Sidebar from "@/components/Sidebar";
import { ScrollText, Library, Plus } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex h-screen bg-background">
        {/* Sidebar */}
        {/* <Sidebar /> */}

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="m-4 mb-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-2xl">
                  <ScrollText className="h-6 w-6" />
                  MTG Card Binder
                </div>
                <div className="flex gap-2">
                  <Link href="/decks">
                    <button  className="gap-2">
                      <Library className="h-4 w-4" />
                      View Decks
                    </button>
                  </Link>
                  <Link href="/decks">
                    <button className="gap-2">
                      <Plus className="h-4 w-4" />
                      Create Deck
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-6">
              {/* Welcome Section */}
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Library className="h-5 w-5" />
                    Welcome to MTG Card Binder
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="space-y-4">
                    <p className="text-gray-600">
                      Create and manage your Magic: The Gathering decks. Search for cards and add them to your custom decks.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-semibold mb-2">Create Decks</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          Build custom decks by adding cards from the MTG database.
                        </p>
                        <Link href="/decks">
                          <button className="w-full">
                            <Plus className="h-4 w-4 mr-2" />
                            Create New Deck
                          </button>
                        </Link>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h3 className="font-semibold mb-2">Manage Decks</h3>
                        <p className="text-sm text-gray-600 mb-3">
                          View, edit, and organize your existing decks.
                        </p>
                        <Link href="/decks">
                          <button className="w-full">
                            <Library className="h-4 w-4 mr-2" />
                            View All Decks
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
      </div>
    </div>
  );
}
