import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardSidebar } from "./_layout"

type DashboardLayoutProps = {
  children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps){
  return (
    <SidebarProvider>
      <DashboardSidebar />
        {/*<SidebarTrigger />*/}
        {children}
    </SidebarProvider>
  )
}
