import { useState } from "react";
import "./App.css";
// import Navbar from "./components/Navbar";
import Homepage from "./pages/Homepage";
import { Routes, Route } from "react-router-dom";
import "@rainbow-me/rainbowkit/styles.css";
import config from "./config/config";
import { darkTheme, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { WagmiProvider } from "wagmi";
import { ShieldedWalletProvider } from "seismic-react";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import NativeBalance from "./components/Getbalance";

const queryClient = new QueryClient();

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <RainbowKitProvider
            modalSize="compact"
            initialChain={5124}
            theme={darkTheme({
              accentColor: "#876878",
              accentColorForeground: "white",
              borderRadius: "small",

              overlayBlur: "small",
            })}
          >
            <ShieldedWalletProvider config={config}>
              <Routes>
                <Route path="/" element={<Homepage />} />
              </Routes>
            </ShieldedWalletProvider>
          </RainbowKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </>
  );
}

export default App;
