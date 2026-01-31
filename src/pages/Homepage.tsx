import React from "react";
// import Swap from "../components/swap";
// import Swap from "../components/Swap";
import Navbar from "../components/Navbar";
import MyBalance from "../components/Getbalance";
import GetSwap from "../components/GetSwap";
// import NativeBalance from "../components/Getbalance";

const Homepage = () => {
  return (
    <>
      <Navbar />
      <MyBalance />
      <GetSwap />
      {/* <Swap /> */}
      {/* <NativeBalance /> */}
    </>
  );
};

export default Homepage;
