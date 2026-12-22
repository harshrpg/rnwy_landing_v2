"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { Logo } from "./hero";
import "./header.css";

export function Header({ business = false }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const login = useRef<HTMLDialogElement>(null);
  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="wrap bar">
        <Logo />
        <button
          ref={trigger}
          className="toggle"
          aria-expanded={open}
          aria-controls="nav"
          aria-label="Navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" aria-label="Main" className={open ? "open" : ""} onClick={() => setOpen(false)}>
          <Link href="/" aria-current={!business ? "page" : undefined}>
            For accountants
          </Link>
          <Link href="/business/" aria-current={business ? "page" : undefined}>
            For business
          </Link>
          {!business && <a href="#plans">Plans</a>}
          <a href="#security">Security</a>
          <button onClick={() => login.current?.showModal()}>Log in</button>
        </nav>
        <a className="button" href="#launch" onClick={() => setOpen(false)}>
          {business ? "Waitlist" : "Early access"} <ArrowUpRight />
        </a>
      </div>
      <dialog
        onClose={() => {
          if (trigger.current?.offsetWidth) trigger.current.focus();
        }}
        ref={login}
        aria-labelledby="login-title"
      >
        <p className="kicker">Coming soon</p>
        <h2 id="login-title">RNWY sign-in</h2>
        <p>
          Sign-in will open when the first practices and businesses get their invitations. You can explore the
          preview without an account.
        </p>
        <button className="button" onClick={() => login.current?.close()}>
          Back to preview
        </button>
      </dialog>
    </header>
  );
}
