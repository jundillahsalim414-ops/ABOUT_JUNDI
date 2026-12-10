'use client';

import dynamic from 'next/dynamic';

const BackendWorld = dynamic(() => import('@/app/components/scene/BackendWorld'), {
  ssr: false,
  loading: () => null,
});

export default function SiteBackdrop() {
  return (
    <>
      <BackendWorld />
      <div className="world-vignette" aria-hidden="true" />
    </>
  );
}