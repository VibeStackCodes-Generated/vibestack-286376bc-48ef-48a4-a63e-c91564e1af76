export default function BlurBlobs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }}>
      {/* White/cream blob */}
      <div
        className="absolute"
        style={{
          width: 776,
          height: 553,
          top: '10%',
          left: '50%',
          transform: 'translateX(-50%)',
          background: 'white',
          filter: 'blur(100px)',
          borderRadius: 2000,
          opacity: 0.6,
        }}
      />
      {/* Pink blob */}
      <div
        className="absolute"
        style={{
          width: 600,
          height: 400,
          top: '30%',
          left: '20%',
          background: '#fe83f2',
          filter: 'blur(100px)',
          borderRadius: 2000,
          opacity: 0.1,
        }}
      />
      {/* Red blob */}
      <div
        className="absolute"
        style={{
          width: 1112,
          height: 415,
          top: '55%',
          right: '-10%',
          background: '#fa8484',
          filter: 'blur(100px)',
          borderRadius: 2000,
          opacity: 0.2,
          transform: 'rotate(34deg)',
        }}
      />
      {/* Second white blob lower */}
      <div
        className="absolute"
        style={{
          width: 600,
          height: 400,
          top: '75%',
          left: '40%',
          background: 'white',
          filter: 'blur(120px)',
          borderRadius: 2000,
          opacity: 0.5,
        }}
      />
    </div>
  );
}
