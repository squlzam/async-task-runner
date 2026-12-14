import { retry } from "../src/retry";
import { withTimeout } from "../src/withTimeout";

async function getBitcoinPrice(): Promise<number> {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=gbp"
  );
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  return data.bitcoin.gbp;
}

async function main() {
  const start = Date.now();

  
  // ✍️ YOUR LINE: get the price using retry (3 attempts, 500ms apart)
  //    with each attempt wrapped in withTimeout (3000ms)
  const price =  await retry(()=>  withTimeout( getBitcoinPrice(),3000), 3,500)
  console.log(`Bitcoin is £${price.toLocaleString("en-GB")} (took ${Date.now() - start}ms)`);
}

main().catch((err) => console.error("Failed:", err.message));