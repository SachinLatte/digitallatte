export default function ProductionWorkGrid({ items, renderTile, offset = 0 }) {
  const flipped = offset > 0;
  const split = flipped ? 2 : 4;
  const evenGrid = "grid gap-4 min-[768px]:grid-cols-2 min-[768px]:grid-rows-2 min-[768px]:max-[991px]:grid-rows-[200px_200px]";
  const tallGrid = "grid gap-4 min-[768px]:max-[991px]:h-[200px] min-[768px]:max-[991px]:grid-cols-2 min-[992px]:grid-rows-[2fr_1fr]";

  return (
    <div className={`grid gap-4 min-[992px]:h-[540px] min-[1281px]:h-[680px] ${flipped ? "min-[992px]:grid-cols-[1fr_2fr]" : "min-[992px]:grid-cols-[2fr_1fr]"}`}>
      <div className={flipped ? tallGrid : evenGrid}>
        {items.slice(0, split).map((item, index) => renderTile(item, offset + index))}
      </div>
      <div className={flipped ? evenGrid : tallGrid}>
        {items.slice(split).map((item, index) => renderTile(item, offset + split + index))}
      </div>
    </div>
  );
}
