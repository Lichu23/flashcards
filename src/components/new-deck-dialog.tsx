"use client";

import { useState, type FormEvent } from "react";
import { addDeck, MAX_NAME } from "@/lib/store";
import { Button, Modal, TextField } from "./ui";

export function NewDeckDialog({ onCreated }: { onCreated: (deckId: string) => void }) {
  const [open, setOpen] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = String(new FormData(event.currentTarget).get("name") ?? "").trim();
    if (!name) return;
    onCreated(addDeck(name));
    setOpen(false);
  }

  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        New deck
      </Button>
      <Modal open={open} onOpenChange={setOpen} title="New deck" description="Group cards by topic, like a language or an exam.">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField label="Deck name" name="name" maxLength={MAX_NAME} autoFocus />
          <div className="flex justify-end gap-2">
            <Button type="button" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Create deck
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
