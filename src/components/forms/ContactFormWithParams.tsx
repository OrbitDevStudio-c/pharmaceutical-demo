"use client";

import { useSearchParams } from "next/navigation";
import EnquiryForm from "./EnquiryForm";

/** Prefills the enquiry form from ?product=<slug> and ?topic=<topic>. */
export default function ContactFormWithParams() {
  const params = useSearchParams();
  const product = params.get("product");
  const topic = params.get("topic");
  return <EnquiryForm key={`${product}-${topic}`} defaultProduct={product} defaultTopic={topic} />;
}
