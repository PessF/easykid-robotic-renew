import { Navbar } from "@/app/components/layout/navbar/navbar";
import { Footer } from "@/app/components/layout/ui/footer";

export default function ServicesLayout({children}: {children: React.ReactNode}) {
  return <><Navbar />{children}<Footer /></>;
}