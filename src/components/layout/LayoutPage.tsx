"use client";

import { FC, useEffect, useState } from "react";
import scss from "./LayoutPage.module.scss";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import Loading from "../pages/preLoading/Loading";

interface LayoutPageprops {
  children: React.ReactNode;
}

const LayoutPage: FC<LayoutPageprops> = ({ children }) => {
  const [loading, setLoading] = useState<boolean>(true);
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 3000);
  }, []);

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className={scss.LayoutPage}>
          <Header />
          <main>{children}</main>
          <Footer />
        </div>
      )}
    </>
  );
};

export default LayoutPage;
