import { connection } from "next/server";
import { fetchImage } from "./image-fetch";
import { CatImage } from "./cat-image";

export default async function Home() {
  await connection();
  const image = await fetchImage();
  console.log("Home 画像取得", image.url);

  return <CatImage url={image.url} />
}