import React from "react";
"use client";
import SwapPanel from "./smooth/swap-panel";
import { useEffect, useRef, useState } from "react";
const QUOTE_DELAY_MS = 900;
const QUOTE_VALIDITY_MS = 2e4;
const MOCK_RATE = 0.412;
const NEBU = {
  balance: 1280.5,
  name: "Nebula",
  symbol: "NEBU"
};
const LUMEN = {
  name: "Lumen",
  symbol: "LUMEN"
};
const mockQuote = (amount, from) => {
  const rate = from === NEBU ? MOCK_RATE : 1 / MOCK_RATE;
  return {
    expiresAt: Date.now() + QUOTE_VALIDITY_MS,
    fee: amount * 2e-4,
    output: amount * rate,
    priceImpact: 4e-3,
    rate
  };
};
function SwapPanelDemo() {
  const [amount, setAmount] = useState("100");
  const [status, setStatus] = useState("ready");
  const [quote, setQuote] = useState(
    () => mockQuote(100, NEBU)
  );
  const [error, setError] = useState();
  const [tokens, setTokens] = useState({ from: NEBU, to: LUMEN });
  const pending = useRef(void 0);
  useEffect(() => () => clearTimeout(pending.current), []);
  const requestQuote = (nextAmount, from = tokens.from) => {
    clearTimeout(pending.current);
    setStatus("quoting");
    setError(void 0);
    pending.current = setTimeout(() => {
      const parsed = Number.parseFloat(nextAmount);
      if (Number.isNaN(parsed) || parsed <= 0) {
        setStatus("error");
        setError("Enter an amount greater than zero.");
        setQuote(void 0);
        return;
      }
      setQuote(mockQuote(parsed, from));
      setStatus("ready");
    }, QUOTE_DELAY_MS);
  };
  const handleAmountChange = (value) => {
    setAmount(value);
    requestQuote(value);
  };
  const handleFlip = () => {
    setTokens((prev) => ({ from: prev.to, to: prev.from }));
    const parsed = Number.parseFloat(amount);
    if (Number.isFinite(parsed) && parsed > 0) {
      setQuote(mockQuote(parsed, tokens.to));
    }
    requestQuote(amount, tokens.to);
  };
  const handleSubmit = () => {
    setStatus("submitting");
    clearTimeout(pending.current);
    pending.current = setTimeout(() => setStatus("ready"), QUOTE_DELAY_MS);
  };
  return <div className="flex w-full items-center justify-center py-8">
      <SwapPanel
    amount={amount}
    error={error}
    from={tokens.from}
    onAmountChange={handleAmountChange}
    onFlip={handleFlip}
    onSubmit={handleSubmit}
    quote={quote}
    slippage={5e-3}
    status={status}
    to={tokens.to}
  />
    </div>;
}
export {
  SwapPanelDemo as default
};
