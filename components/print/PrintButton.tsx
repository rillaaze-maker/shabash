"use client";

import { Printer } from "lucide-react";

import { Button } from "@/components/ui/Button";

export function PrintButton() {
  return (
    <Button onClick={() => window.print()} size="lg">
      <Printer className="h-5 w-5" />
      چاپ کارت‌ها
    </Button>
  );
}
