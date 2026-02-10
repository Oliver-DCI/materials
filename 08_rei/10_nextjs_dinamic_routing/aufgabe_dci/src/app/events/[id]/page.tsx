import React from "react";
import Link from "next/link";

type IdParamsEvent = {
  params: Promise<{ id: string }>;
};

export default async function EventDetail({ params }: IdParamsEvent) {
  const { id } = await params;
  return (
    <div className="flex flex-col justify-center">
      <h2>Events</h2>
      <div>
        <p> Event {id}</p>
      </div>
    </div>
  );
}
