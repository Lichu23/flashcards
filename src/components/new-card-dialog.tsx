"use client";

import { useState, type FormEvent } from "react";
import { addCard, MAX_TEXT } from "@/lib/store";
import { Button, Modal, TextField } from "./ui";

export function NewCardDialog({ deckId }: { deckId: string }) {
  const [open, setOpen] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const front = String(form.get("front") ?? "").trim();
    const back = String(form.get("back") ?? "").trim();
    if (!front || !back) return;
    addCard(deckId, front, back);
    setOpen(false);
  }

  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Add card
      </Button>
      <Modal open={open} onOpenChange={setOpen} title="Add card">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField label="Front" name="front" maxLength={MAX_TEXT} multiline autoFocus />
          <TextField label="Back" name="back" maxLength={MAX_TEXT} multiline />
          <div className="flex justify-end gap-2">
            <Button type="button" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Add card
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
