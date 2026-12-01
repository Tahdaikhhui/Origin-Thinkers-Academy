import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata: Metadata={title:"Origin Thinkers Academy",description:"Independent lifelong learning, from letters to scientific inquiry.",icons:{icon:(process.env.NEXT_PUBLIC_BASE_PATH||"")+"/mark.svg"}};
export default function RootLayout({children}:{children:ReactNode}){return <html lang="en"><body>{children}</body></html>}
