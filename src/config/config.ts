import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { sanvil } from "seismic-viem";

const sanvilWithRpc = {
  ...sanvil,
  rpcUrls: {
    default: {
      http: ["https://gcp-0.seismictest.net/rpc"],
    },
  },
};

const config = getDefaultConfig({
  appName: "hahawallet",
  projectId: "3b3369c5678f62c92ed5e4e23ad464f5",
  chains: [sanvilWithRpc],
  ssr: true,
});

export default config;
