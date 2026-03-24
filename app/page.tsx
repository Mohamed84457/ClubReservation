import Link from "next/link";

export default function Home() {
  return (
    <div>
      welcome to master page
      <br />
      <Link href={"/venus"}>venus</Link>
      <br />
      <Link href={"/Home"}>Home</Link>
    </div>
  );
}
