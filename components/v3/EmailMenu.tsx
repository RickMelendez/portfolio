"use client"

import { useState } from "react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { LINKS } from "./data"

const EMAIL_SUBJECT = "Hello from your portfolio"
const COPIED_FEEDBACK_MS = 2000

/**
 * A plain mailto: link does nothing for visitors without a desktop mail app
 * (most people who use Gmail or Outlook in the browser), so the button offers
 * webmail compose links and a copy option as well.
 */
export function emailComposeLinks(email: string) {
  const to = encodeURIComponent(email)
  const subject = encodeURIComponent(EMAIL_SUBJECT)
  return {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}&su=${subject}`,
    outlook: `https://outlook.office.com/mail/deeplink/compose?to=${to}&subject=${subject}`,
    mailApp: `mailto:${email}?subject=${subject}`,
  }
}

type EmailMenuProps = { label: string; className: string; align?: "start" | "end" }

export function EmailMenu({ label, className, align = "end" }: EmailMenuProps) {
  const [hasCopied, setHasCopied] = useState(false)
  const links = emailComposeLinks(LINKS.email)

  async function copyAddress(event: Event) {
    // Keep the menu open so the "Copied" confirmation is visible.
    event.preventDefault()
    try {
      await navigator.clipboard.writeText(LINKS.email)
      setHasCopied(true)
      setTimeout(() => setHasCopied(false), COPIED_FEEDBACK_MS)
    } catch {
      window.location.href = links.mailApp
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={className}>{label}</DropdownMenuTrigger>
      <DropdownMenuContent align={align} sideOffset={8} className="glass min-w-[220px] rounded-2xl border-0 p-1.5 text-[#e8ecf4]">
        <DropdownMenuItem asChild className={ITEM_CLASS}>
          <a href={links.gmail} target="_blank" rel="noreferrer">Open in Gmail</a>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className={ITEM_CLASS}>
          <a href={links.outlook} target="_blank" rel="noreferrer">Open in Outlook</a>
        </DropdownMenuItem>
        <DropdownMenuItem onSelect={copyAddress} className={ITEM_CLASS}>
          {hasCopied ? "Copied to clipboard" : `Copy ${LINKS.email}`}
        </DropdownMenuItem>
        <DropdownMenuItem asChild className={ITEM_CLASS}>
          <a href={links.mailApp}>Use my mail app</a>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const ITEM_CLASS = "cursor-pointer rounded-xl px-3 py-2 text-[13px] focus:bg-[rgba(124,196,255,0.14)] focus:text-white"
