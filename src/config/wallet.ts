import { createShieldedWalletClient, seismicDevnet1 } from "seismic-viem";
import { http } from "viem";
import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
// import { deflate } from "zlib";

const account = privateKeyToAccount(generatePrivateKey());

const wallet = await createShieldedWalletClient({
  chain: seismicDevnet1,
  transport: http("https://gcp-0.seismictest.net/rpc"),
  account,
});

export default wallet;
