"use client"
import Image from "next/image";
import BannerSection from "./components/home-component/BannerSection";
import LatestProduct from "./components/home-component/LatestProduct";

export default function Home() {
 
  return (
    <>
<BannerSection />
    <LatestProduct />
    </>
  );
}
