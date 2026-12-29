import React from 'react';

export const PromecHeaderLogo: React.FC<{ dark?: boolean }> = ({ dark = false }) => {
  const fill = dark ? '#0F1729' : '#FFFFFF';
  const innerFill = dark ? '#FFFFFF' : '#11100E';
  return (
    <svg
      width="221"
      height="21"
      viewBox="0 0 221 21"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="PROMEC"
      style={{ display: 'block' }}
    >
      {/* White pill housing P R O */}
      <rect x="0.5" y="0.5" width="117" height="20" rx="2" fill={fill} />
      {/* P */}
      <path
        d="M8 5H19.5C22 5 23.5 6.4 23.5 8.5C23.5 10.6 22 12 19.5 12H12V16H8V5ZM12 7.5V9.6H18.2C19.1 9.6 19.6 9.1 19.6 8.5C19.6 7.9 19.1 7.5 18.2 7.5H12Z"
        fill={innerFill}
      />
      {/* R */}
      <path
        d="M43.5 5H55.5C58 5 59.5 6.4 59.5 8.3C59.5 9.9 58.5 11.1 56.8 11.5L60.2 16H55.5L52.6 12H47.5V16H43.5V5ZM47.5 7.4V9.6H54.1C55 9.6 55.5 9.1 55.5 8.5C55.5 7.9 55 7.4 54.1 7.4H47.5Z"
        fill={innerFill}
      />
      {/* O */}
      <path
        d="M82.5 5H98.5C101 5 102.5 6.5 102.5 9V12C102.5 14.5 101 16 98.5 16H82.5C80 16 78.5 14.5 78.5 12V9C78.5 6.5 80 5 82.5 5ZM82.5 7.7V13.3H98.5V7.7H82.5Z"
        fill={innerFill}
      />
      {/* M */}
      <path
        d="M124 16V5H129L136.5 11.5L144 5H149V16H145.2V9.8L137.8 16H135.2L127.8 9.8V16H124Z"
        fill={fill}
      />
      {/* E */}
      <path
        d="M163 5H183V7.8H167V9.3H180.5V11.8H167V13.2H183V16H163V5Z"
        fill={fill}
      />
      {/* C */}
      <path
        d="M198 5H219V7.9H202V13.1H219V16H198C195.8 16 194.2 14.4 194.2 12.2V8.8C194.2 6.6 195.8 5 198 5Z"
        fill={fill}
      />
    </svg>
  );
};

export const AmecShieldIcon: React.FC<{ size?: number }> = ({ size = 44 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    style={{ display: 'block', flexShrink: 0 }}
  >
    <defs>
      <linearGradient id="amecMetallicBorder" x1="8" y1="5" x2="40" y2="43" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#CBD5E1" />
        <stop offset="100%" stopColor="#94A3B8" />
      </linearGradient>
      <linearGradient id="amecInnerDark" x1="24" y1="8" x2="24" y2="40" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#262930" />
        <stop offset="100%" stopColor="#0D0F13" />
      </linearGradient>
    </defs>
    <path
      d="M24 4L40 10.2V22.6C40 32.8 33.1 40.9 24 44C14.9 40.9 8 32.8 8 22.6V10.2L24 4Z"
      fill="url(#amecMetallicBorder)"
    />
    <path
      d="M24 7.2L37.2 12.3V22.5C37.2 31 31.4 37.8 24 40.5C16.6 37.8 10.8 31 10.8 22.5V12.3L24 7.2Z"
      fill="url(#amecInnerDark)"
    />
    {/* Stylized AMEC crest waves inside shield */}
    <path
      d="M14.5 23.5L20.5 17.5L24 21L27.5 17.5L33.5 23.5L30.8 26.2L27.5 22.9L24 26.4L20.5 22.9L17.2 26.2L14.5 23.5Z"
      fill="#FFFFFF"
    />
    <path
      d="M18.5 29.2L24 23.8L29.5 29.2L24 34.4L18.5 29.2Z"
      fill="#94A3B8"
      opacity="0.85"
    />
  </svg>
);

export const AmecShieldPromecLogo: React.FC<{ layout?: 'horizontal' | 'vertical'; darkText?: boolean }> = ({
  layout = 'horizontal',
  darkText = false,
}) => {
  const color = darkText ? '#0F1729' : '#FFFFFF';
  const wordmark = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: layout === 'vertical' ? 'center' : 'flex-start',
        lineHeight: 1,
        color,
      }}
    >
      <span
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 700,
          fontSize: layout === 'vertical' ? 20 : 18,
          letterSpacing: '0.32em',
          paddingLeft: layout === 'vertical' ? '0.32em' : 0,
        }}
      >
        AMEC
      </span>
      <span
        style={{
          fontFamily: "'Montserrat', sans-serif",
          fontWeight: 500,
          fontSize: 9,
          letterSpacing: '0.36em',
          marginTop: 4,
          opacity: 0.9,
          paddingLeft: layout === 'vertical' ? '0.36em' : 0,
        }}
      >
        TECHNOLOGY
      </span>
    </div>
  );

  if (layout === 'vertical') {
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <AmecShieldIcon size={46} />
        {wordmark}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <AmecShieldIcon size={40} />
      {wordmark}
    </div>
  );
};

export const PromecWatermarkSvg: React.FC = () => (
  <svg
    viewBox="0 0 1264 76"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="footer-watermark-svg"
    aria-label="PROMEC"
  >
    <defs>
      <linearGradient id="promecGrad" x1="0" y1="0" x2="0" y2="76" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#383A40" />
        <stop offset="100%" stopColor="#16171A" />
      </linearGradient>
    </defs>
    {/* P */}
    <path
      d="M2 1H116C136 1 148 11 148 27C148 43 136 53 116 53H32V75H2V1ZM32 20V34H106C113 34 117 31 117 27C117 23 113 20 106 20H32Z"
      fill="url(#promecGrad)"
    />
    {/* R */}
    <path
      d="M216 1H336C358 1 372 11 372 26C372 38 364 47 350 51L382 75H340L314 54H246V75H216V1ZM246 19V35H325C333 35 338 32 338 27C338 22 333 19 325 19H246Z"
      fill="url(#promecGrad)"
    />
    {/* O */}
    <path
      d="M466 1H580C598 1 607 10 607 28V48C607 66 598 75 580 75H466C448 75 439 66 439 48V28C439 10 448 1 466 1ZM471 21V55H575V21H471Z"
      fill="url(#promecGrad)"
    />
    {/* M */}
    <path
      d="M674 75V1H708L758 46L808 1H842V75H813V34L767 75H749L703 34V75H674Z"
      fill="url(#promecGrad)"
    />
    {/* E */}
    <path
      d="M914 1H1050V20H944V29H1036V46H944V56H1050V75H914V1Z"
      fill="url(#promecGrad)"
    />
    {/* C */}
    <path
      d="M1156 1H1264V20H1161V56H1264V75H1156C1139 75 1130 66 1130 49V27C1130 10 1139 1 1156 1Z"
      fill="url(#promecGrad)"
    />
  </svg>
);
