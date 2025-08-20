import React, { useState } from "react";

import { ProfileMain, SideBar } from "../index";

const Profile = ({
  setActive,
  getAllERC20TokenListed,
  getUserERC20Tokens,
  address,
  fee,
  createERC20,
  balance,
  widthdrawFund,
  donateFund,
  getAllDonation,
  mainBalance,
  setTransfer,
  nativeToken,
}) => {
  const [open, setOpen] = useState("Dashboard");

  return (
    <div class="dsahboard-area bg-color area-padding-3">
      <div class="container">
        <div class="row">
          <SideBar
            address={address}
            setOpen={setOpen}
            open={open}
            setActive={setActive}
            setTransfer={setTransfer}
          />
          <ProfileMain
            getAllERC20TokenListed={getAllERC20TokenListed}
            getUserERC20Tokens={getUserERC20Tokens}
            setOpen={setOpen}
            open={open}
            fee={fee}
            createERC20={createERC20}
            address={address}
            balance={balance}
            widthdrawFund={widthdrawFund}
            donateFund={donateFund}
            getAllDonation={getAllDonation}
            mainBalance={mainBalance}
            nativeToken={nativeToken}
          />
        </div>
      </div>
    </div>
  );
};

export default Profile;
