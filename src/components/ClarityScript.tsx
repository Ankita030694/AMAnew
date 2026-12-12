'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';

/* Microsoft Clarity project "AMA Legal Solutions Website" */
const CLARITY_ID = (process.env.NEXT_PUBLIC_CLARITY_ID || 'zrr0u9jb4d').trim();

/* Internal screens show lead details, so they are never recorded */
const isInternalPath = (pathname: string | null) =>
  Boolean(pathname?.startsWith('/admin') || pathname?.startsWith('/login'));

type ClarityWindow = Window & { clarity?: (...args: unknown[]) => void };

export default function ClarityScript() {
  const pathname = usePathname();
  const internal = isInternalPath(pathname);

  // If someone reaches an internal screen after Clarity has loaded on a public page, stop recording
  useEffect(() => {
    if (internal) (window as ClarityWindow).clarity?.('stop');
  }, [internal]);

  if (internal || !CLARITY_ID) return null;

  return (
    <Script
      id="ms-clarity"
      strategy="lazyOnload"
      dangerouslySetInnerHTML={{
        __html: `(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_ID}");`,
      }}
    />
  );
}
