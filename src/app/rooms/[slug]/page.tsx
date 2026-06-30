import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { rooms } from "@/lib/data";
import { RoomDetail } from "@/components/rooms/room-detail";

export function generateStaticParams() {
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return { title: "Room Not Found" };
  return {
    title: room.name,
    description: room.description,
    openGraph: { images: [room.images[0]] },
  };
}

export default async function RoomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) notFound();

  const similar = rooms.filter((r) => r.slug !== slug).slice(0, 3);

  return (
    <div className="pt-24">
      <RoomDetail room={room} similar={similar} />
    </div>
  );
}
