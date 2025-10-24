"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function Home() {
  const { push } = useRouter();
  const products = [
    { name: "Burger", id: 1 },
    { name: "Burger2", id: 2 },
    { name: "Burger3", id: 3 },
  ];
  return (
    <div>
      {products.map((item) => (
        <h1 onClick={() => push(`/product/${item.id}`)} key={item.id}>
          {item.name}
        </h1>
      ))}

      {/* <Image src={} alt={} width={} height={}/> */}
    </div>
  );
}
