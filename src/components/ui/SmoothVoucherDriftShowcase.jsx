import React from "react";
import VoucherDrift from "./smooth/voucher-drift";
const vouchers = [
  { code: "WEEKEND", saving: 24 },
  { code: "STUDIO", saving: 12 },
  { code: "WELCOME", saving: 9 }
];
function VoucherDriftDemo() {
  return <VoucherDrift total={134} vouchers={vouchers} />;
}
export {
  VoucherDriftDemo as default
};
