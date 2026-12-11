// components/app-breadcrumb.tsx (Server Component - tanpa 'use client')
import { Fragment } from 'react';
import Link from 'next/link';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

export type BreadcrumbLinkItem = {
  title: string;
  href?: string;
};

export default function BreadCrumbComp({ links }: { links: BreadcrumbLinkItem[] }) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {links.map((link, index) => {
          const isLast = index === links.length - 1;

          return (
            <Fragment key={link.href || link.title || index}>
              <BreadcrumbItem>
                {isLast || !link.href ? (
                  <BreadcrumbPage className='font-medium'>{link.title}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link href={link.href} />}>
                    {link.title}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
              {!isLast && <BreadcrumbSeparator />}
            </Fragment>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}