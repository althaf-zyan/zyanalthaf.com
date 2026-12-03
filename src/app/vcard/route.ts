import fs from "node:fs"
import { fileURLToPath } from "node:url"
import { NextResponse } from "next/server"
import { decodeEmail, decodePhoneNumber } from "@/utils/string"

import { USER } from "@/features/portfolio/data/user"

/**
 * A 256px JPEG copy of the avatar, made once with sharp. Regenerate it when the
 * avatar changes. Read with the pattern vinext inlines, since sharp and the file
 * system are unavailable on Cloudflare Workers.
 */
const AVATAR_JPEG = fs.readFileSync(
  fileURLToPath(new URL("../../assets/avatar-vcard.jpg", import.meta.url))
)

export const revalidate = false
export const dynamic = "force-static"
export const dynamicParams = false

export async function GET() {
  // Written by hand (vCard 3.0, RFC 2426): the vcard-creator package's UMD build
  // does not load under vinext on Cloudflare Workers.
  const job = USER.jobs[0]
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N;CHARSET=utf-8:${USER.lastName};${USER.firstName};;;`,
    `FN;CHARSET=utf-8:${USER.displayName}`,
    // Optional fields are left out rather than emitted empty.
    USER.website && `URL:${USER.website}`,
    USER.phoneNumberB64 &&
      `TEL;TYPE=CELL:${decodePhoneNumber(USER.phoneNumberB64)}`,
    USER.address && `ADR;WORK;POSTAL;CHARSET=utf-8:${USER.address};;;;;;`,
    USER.emailB64 && `EMAIL;INTERNET:${decodeEmail(USER.emailB64)}`,
    `PHOTO;ENCODING=b;TYPE=JPEG:${AVATAR_JPEG.toString("base64")}`,
    job && `ORG;CHARSET=utf-8:${job.company}`,
    job && `TITLE;CHARSET=utf-8:${job.title}`,
    "END:VCARD",
  ].filter((line): line is string => Boolean(line))

  return new NextResponse(lines.map(foldLine).join("\r\n") + "\r\n", {
    status: 200,
    headers: {
      "Content-Type": "text/x-vcard",
      "Content-Disposition": `attachment; filename=${USER.username}-vcard.vcf`,
    },
  })
}

/** vCard lines longer than 75 characters continue on lines starting with a space. */
function foldLine(line: string) {
  const parts = [line.slice(0, 75)]
  for (let i = 75; i < line.length; i += 74)
    parts.push(" " + line.slice(i, i + 74))
  return parts.join("\r\n")
}
