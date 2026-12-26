"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [opened,setOpened] = useState(false);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = String(data.get("topic") || "General inquiry");
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
    window.location.href = `mailto:anthony@aikenadventures.com?subject=${encodeURIComponent("AikenAdventures: "+subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }
  return <form className="contact-form" onSubmit={prepare}>
    <h2>Drop us a note</h2>
    <label>Your name<input name="name" required autoComplete="name" maxLength={100}/></label>
    <label>Email address<input name="email" type="email" required autoComplete="email" maxLength={200}/></label>
    <label>What is your message about?
      <select name="topic"><option>Travel question</option><option>Adventure suggestion</option><option>Brand partnership</option><option>Discover Jesus</option><option>General inquiry</option></select>
    </label>
    <label>Your message<textarea name="message" required maxLength={3000}/></label>
    <button className="button" type="submit">Open email draft</button>
    <p>We'll prepare your note in your email app so you can review it and send it directly. Please don't include sensitive personal information.</p>
    {opened ? <p role="status">Your email draft should open in your email app. Nothing is sent until you select Send. If it doesn't open, email us directly at anthony@aikenadventures.com.</p> : null}
  </form>;
}
