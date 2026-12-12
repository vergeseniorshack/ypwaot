// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
'use client';

import { cn } from '@/lib/utils';

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('animate-pulse rounded-md bg-gray-800/50', className)} {...props} />;
}

export { Skeleton };
