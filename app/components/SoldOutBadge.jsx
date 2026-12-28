export function SoldOutBadge({overlay = false, comingSoon = false}) {
  return (
    <span
      style={{
        display: 'inline-block',
        backgroundColor: '#263b2c',
        color: '#f8f2e4',
        padding: '5px 9px',
        fontFamily: 'Arial, sans-serif',
        fontSize: '10px',
        fontWeight: '700',
        letterSpacing: '1.5px',
        borderRadius: '2px',
        lineHeight: '1.4',
        whiteSpace: 'nowrap',
        ...(overlay ? {
          position: 'absolute',
          top: '10px',
          right: '10px',
          zIndex: 2,
          padding: '8px 12px',
          fontSize: '11px',
          boxShadow: '0 2px 5px rgba(0,0,0,0.15)',
          pointerEvents: 'none',
        } : {}),
      }}
    >
      {comingSoon ? 'COMING SOON' : 'SOLD OUT'}
    </span>
  );
}
