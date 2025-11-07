import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { Separator } from '@/components/ui/separator';
import { Fragment, ReactNode } from 'react';
import { SidebarTrigger } from './ui/sidebar';

type BreadcrumbItem = {
  title: string;
  href?: string;
};

export function AppSidebarContent(props: { children: ReactNode; breadcrumbItems?: BreadcrumbItem[] }) {
  const breadcrumbLength = props.breadcrumbItems?.length ?? 0;

  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-2">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          {breadcrumbLength > 0 && (
            <Breadcrumb>
              <BreadcrumbList>
                {props.breadcrumbItems?.map((item, index) => {
                  return (
                    <Fragment key={index}>
                      <BreadcrumbItem className="hidden md:block">
                        <BreadcrumbLink href={item.href}>{item.title}</BreadcrumbLink>
                      </BreadcrumbItem>
                      {index !== breadcrumbLength - 1 && <BreadcrumbSeparator className="hidden md:block" />}
                    </Fragment>
                  );
                })}
              </BreadcrumbList>
            </Breadcrumb>
          )}
        </div>
      </header>
      <div className="w-full flex flex-1 flex-col gap-4 p-4 pt-0 overflow-auto">{props.children}</div>
    </>
  );
}
