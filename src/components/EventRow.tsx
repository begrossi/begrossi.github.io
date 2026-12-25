import type { Event } from "@/data/events";
import { formatDate } from "@/data/date";
import RecordRow from "./RecordRow";

export default function EventRow({ event }: { event: Event }) {
  return (
    <RecordRow
      href={event.url}
      date={formatDate(event.date)}
      title={event.name}
      detail={event.topic}
      meta={`${event.role}, ${event.location}`}
    />
  );
}
