export default function DeckSummery() {
    return (
        <div>
            <h1>Deck Summary</h1>
            <div className="grid grid-cols-4 gap-1">
                <div className="col-span-4">
                    <p className="text-center text-sm font-medium h-10 bg-green-500 text-white flex items-center justify-center rounded-md000000">Green deck</p>
                </div>
                <DeckSpecSummaryItem title="Rare" value={10} />
                <DeckSpecSummaryItem title="Lands" value={10} />
                <DeckSpecSummaryItem title="Mythics" value={10} />
                <DeckSpecSummaryItem title="Mono" value={10} />
                
            </div>
        </div>
    );
}

const DeckSpecSummaryItem = ({ title, value }: { title: string, value: number }) => {


    return (
        <div className={`bg-black text-white flex flex-col text-center items-center justify-center p-2 rounded-md`}>
            <p>{value}</p>
            <p className="text-xs">{title}</p>
        </div>
    );
}