import React from "react";
import type { Metadata } from "next";
import { ListPropertyClient } from "@/components/listings/ListPropertyClient";

export const metadata: Metadata = {
  title: "List Property | RentPulse",
  description:
    "Publish an entire Dhaka apartment or roommate seat with transparent utility unbundling and SHA-256 title deed checks.",
};

export default function ListPropertyPage() {
  return <ListPropertyClient />;
}
