import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./ShadcnCard";
import { Button } from "./ShadcnButton";

export default function ShadcnCardShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Miso’s reading nook</CardTitle>
          <CardDescription>
            Quiet corner shelf reserved for afternoon naps.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed text-[var(--text-secondary,#525252)]">
            Two wool blankets, one sunny windowsill, and zero interruptions
            until dinner at six.
          </p>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline" size="sm">
            Skip
          </Button>
          <Button size="sm">Log nap</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
