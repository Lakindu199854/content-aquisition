import React, { ReactNode } from 'react';

interface LayoutProps {
  routeName: string;
  children: ReactNode;
}

function Layout(props: LayoutProps) {
  return <div className="px-8 py-6 mx-auto text-gray-400">{props.children}</div>;
}

export default Layout;
