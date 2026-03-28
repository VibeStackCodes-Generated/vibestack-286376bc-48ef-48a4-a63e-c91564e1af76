export default function DashedGridLines() {
  return (
    <div className="absolute inset-0 max-w-[1240px] mx-auto pointer-events-none" style={{ zIndex: 0 }}>
      <div className="dashed-line-left" />
      <div className="dashed-line-right" />
      {/* Top dots */}
      <div className="grid-dot" style={{ left: 15, top: 200 }} />
      <div className="grid-dot" style={{ right: 15, top: 200 }} />
      {/* Mid dots */}
      <div className="grid-dot" style={{ left: 15, top: '33%' }} />
      <div className="grid-dot" style={{ right: 15, top: '33%' }} />
      <div className="grid-dot" style={{ left: 15, top: '50%' }} />
      <div className="grid-dot" style={{ right: 15, top: '50%' }} />
      <div className="grid-dot" style={{ left: 15, top: '66%' }} />
      <div className="grid-dot" style={{ right: 15, top: '66%' }} />
      <div className="grid-dot" style={{ left: 15, bottom: 200 }} />
      <div className="grid-dot" style={{ right: 15, bottom: 200 }} />
    </div>
  );
}
