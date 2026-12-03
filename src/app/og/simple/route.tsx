import fs from "node:fs"
import { fileURLToPath } from "node:url"
import { ImageResponse } from "next/og"

import { clampParam } from "../params"

// `fs.readFileSync(fileURLToPath(new URL(...)))` is the form vinext inlines at
// build time, so the fonts also load on Cloudflare Workers (no file system).
const geistSemiBold = fs.readFileSync(
  fileURLToPath(
    new URL("../../../assets/fonts/Geist-SemiBold.ttf", import.meta.url)
  )
)

const geistMonoRegular = fs.readFileSync(
  fileURLToPath(
    new URL("../../../assets/fonts/GeistMono-Regular.ttf", import.meta.url)
  )
)

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)

  const title = clampParam(searchParams.get("title"), 160)
  const description = clampParam(searchParams.get("description"), 320)

  return new ImageResponse(
    <div tw="flex h-full w-full bg-black text-zinc-50">
      <div tw="absolute inset-y-0 left-12 flex w-px border border-zinc-800" />
      <div tw="absolute inset-y-0 right-12 flex w-px border border-zinc-800" />
      <div tw="absolute inset-x-0 top-12 flex h-px border border-zinc-800" />
      <div tw="absolute inset-x-0 bottom-12 flex h-px border border-zinc-800" />

      <div tw="absolute top-18 left-18 flex">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 224 256"
          width={56}
          height={64}
        >
          <path
            fill="currentColor"
            d="M0 0h224v32h-224zM0 32h224v32h-224zM128 64h96v32h-96zM96 96h96v32h-96zM32 128h96v32h-96zM0 160h96v32h-96zM0 192h224v32h-224zM0 224h224v32h-224z"
          />
        </svg>
      </div>

      <div tw="absolute inset-x-0 top-40 bottom-24 flex flex-col justify-end border-t-2 border-zinc-800">
        <div
          tw="border-t-2 border-b-2 border-zinc-800 px-18"
          style={{
            fontFamily: "GeistSans",
            fontWeight: 600,
            fontSize: 64,
            lineHeight: 1,
            textWrap: "balance",
            letterSpacing: "-0.025em",
          }}
        >
          {title}
        </div>

        {description && (
          <div tw="flex flex-col">
            <div
              tw="border-b-2 border-zinc-800 px-18 py-8 text-zinc-400"
              style={{
                fontFamily: "GeistMono",
                fontWeight: 400,
                fontSize: 32,
                lineHeight: 1.25,
                textWrap: "balance",
              }}
            >
              {description}
            </div>
          </div>
        )}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: "GeistSans",
          data: geistSemiBold,
          weight: 600,
        },
        {
          name: "GeistMono",
          data: geistMonoRegular,
          weight: 400,
        },
      ],
      headers: {
        "Cache-Control": "public, max-age=3600, s-maxage=31536000, immutable",
      },
    }
  )
}
