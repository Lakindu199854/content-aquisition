import React, { ReactNode } from 'react';

interface ExecutorLayoutProps {
  routeName: string;
  children: ReactNode;
}

function ExecutorLayout(props: ExecutorLayoutProps) {
  return <div className="px-8 py-6 mx-auto dark:text-dark-text text-light-text">{props.children}</div>;
}

export default ExecutorLayout;
