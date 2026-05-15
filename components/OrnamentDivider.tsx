export function OrnamentDivider({ style = 'full' }: { style?: 'full' | 'wave' }) {
  if (style === 'wave') {
    return (
      <div className="ornament">
        <svg width="260" height="16" viewBox="0 0 260 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="8" x2="98" y2="8" stroke="#b8860b" strokeWidth="0.7"/>
          <path
            d="M106 8 L112 2 L118 8 L124 2 L130 8 L136 2 L142 8 L148 2 L154 8"
            stroke="#b8860b" strokeWidth="0.9" fill="none"
          />
          <line x1="162" y1="8" x2="260" y2="8" stroke="#b8860b" strokeWidth="0.7"/>
        </svg>
      </div>
    )
  }

  return (
    <div className="ornament">
      <svg width="340" height="22" viewBox="0 0 340 22" fill="none" xmlns="http://www.w3.org/2000/svg">
        <line x1="0" y1="11" x2="135" y2="11" stroke="#b8860b" strokeWidth="0.7"/>
        <circle cx="0"   cy="11" r="2" fill="#b8860b" opacity="0.45"/>
        <circle cx="340" cy="11" r="2" fill="#b8860b" opacity="0.45"/>
        <path
          d="M143 11 Q152 3 161 11 Q170 19 179 11"
          stroke="#b8860b" strokeWidth="1.1" fill="none"
        />
        <circle cx="161" cy="11" r="3" fill="#b8860b"/>
        <line x1="187" y1="11" x2="340" y2="11" stroke="#b8860b" strokeWidth="0.7"/>
      </svg>
    </div>
  )
}
