import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { Resvg } from "@resvg/resvg-js";

const items = [
  ["assets/x/profile.svg", "assets/x/profile.png"],
  ["assets/x/header.svg", "assets/x/header.png"],
  ["assets/x/post-01.svg", "assets/x/post-01.png"],
  ["assets/x/post-02.svg", "assets/x/post-02.png"],
  ["assets/x/post-01.svg", "public/og.png", 1200],
];

mkdirSync("assets/x", { recursive: true });
mkdirSync("public", { recursive: true });
for (const [source, destination, width] of items) {
  const svg = readFileSync(source);
  const image = new Resvg(svg, width ? { fitTo: { mode: "width", value: width } } : {});
  writeFileSync(destination, image.render().asPng());
  process.stdout.write(destination + "\n");
}
