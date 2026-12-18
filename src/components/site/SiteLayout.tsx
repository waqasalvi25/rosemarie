import { Outlet } from "react-router-dom";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CustomCursor, PageLoader, ScrollProgress, SmoothScroll } from "@/components/MotionLayer";

export function SiteLayout() {
  return (
    <>
      <PageLoader />
      <SmoothScroll />
      <ScrollProgress />
      <CustomCursor />
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}
