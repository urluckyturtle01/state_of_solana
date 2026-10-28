"use client";

import { ReactNode } from "react";
import Layout from "../components/Layout";
import ZzinjTabsHeader from "./components/ZzinjTabsHeader";
import { usePathname } from "next/navigation";

interface ZzinjLayoutProps {
  children: ReactNode;
}

export default function ZzinjLayout({ children }: ZzinjLayoutProps) {
  const pathname = usePathname();
  const activeTab = pathname.split('/')[2] || "zzsub";

  return (
    <Layout>
      <div className="space-y-6">
        <ZzinjTabsHeader activeTab={activeTab} />
        {children}
      </div>
    </Layout>
  );
}
