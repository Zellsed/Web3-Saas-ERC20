import React, { useEffect, useState } from "react";
import {
  Header,
  Footer,
  UserProfile,
  Profile,
  ERC20,
  Transfer,
  HeroSection,
  About,
  Brand,
  Swap,
  Welcome,
  Information,
  Staking,
  Feature,
  Faq,
} from "../Components/index";

import { useStateContext } from "../Context/index";

const index = () => {
  const {
    createERC20,
    getAllERC20TokenListed,
    getUserERC20Tokens,
    fee,
    address,
    transferNativeToken,
    nativeToken,
  } = useStateContext();

  return (
    <div>
      <Header />
      <main>
        <HeroSection />
        <About />
        <Brand />
        <Swap
          nativeToken={nativeToken}
          transferNativeToken={transferNativeToken}
        />
        <Welcome />
        {/* <Information />
        <Staking />
        <Feature /> */}
        <Faq />
      </main>
      <Footer />
    </div>
  );
};

export default index;
