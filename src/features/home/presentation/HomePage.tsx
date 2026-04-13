import { Button } from "@/components/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from "@/components/ui/button-group"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { BadgeDollarSign, Pause, Sparkles } from "lucide-react"

const chatMessages = [
  {
    id: "yt-1",
    source: "YouTube",
    author: "PixelCrafter",
    timestamp: "19:42",
    text: "ship the merged chat first. styling can follow after transport lands.",
  },
  {
    id: "tw-1",
    source: "Twitch",
    author: "hikari_dev",
    timestamp: "19:42",
    text: "the split between chat and paid events is super readable already.",
  },
  {
    id: "yt-2",
    source: "YouTube",
    author: "quietcable",
    timestamp: "19:43",
    text: "would love to keep source identity visible even in the merged timeline.",
  },
  {
    id: "tw-2",
    source: "Twitch",
    author: "maplebyte",
    timestamp: "19:43",
    text: "compact rows feel right here. no need for card-per-message.",
  },
  {
    id: "yt-3",
    source: "YouTube",
    author: "chatops-lab",
    timestamp: "19:44",
    text: "later we can pin paid highlights or mod actions in a separate lane.",
  },
  {
    id: "tw-3",
    source: "Twitch",
    author: "lowlatency",
    timestamp: "19:45",
    text: "keep the main stream dense and let moderation tools expand on hover.",
  },
  {
    id: "yt-4",
    source: "YouTube",
    author: "NovaFrame",
    timestamp: "19:45",
    text: "this already feels closer to an actual chat dock.",
  },
] as const

const paidMessages = [
  {
    id: "donation-1",
    source: "YouTube",
    kind: "Super Chat",
    author: "Aster Nova",
    value: "$10.00",
    timestamp: "19:40",
    text: "this shell is getting clean fast.",
  },
  {
    id: "sub-1",
    source: "Twitch",
    kind: "Gift Subs",
    author: "bytepilot",
    value: "5 gifted",
    timestamp: "19:41",
    text: "dropping some gifts while the overlay is being tested.",
  },
  {
    id: "sub-2",
    source: "YouTube",
    kind: "Membership",
    author: "Luma Works",
    value: "Tier 2",
    timestamp: "19:44",
    text: "happy to see paid interactions isolated from the main feed.",
  },
] as const

type PlatformSource = "YouTube" | "Twitch"

function YouTubeIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-3.5"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M21.6 7.2a2.98 2.98 0 0 0-2.1-2.1C17.6 4.5 12 4.5 12 4.5s-5.6 0-7.5.6a2.98 2.98 0 0 0-2.1 2.1C1.8 9.1 1.8 12 1.8 12s0 2.9.6 4.8a2.98 2.98 0 0 0 2.1 2.1c1.9.6 7.5.6 7.5.6s5.6 0 7.5-.6a2.98 2.98 0 0 0 2.1-2.1c.6-1.9.6-4.8.6-4.8s0-2.9-.6-4.8Z"
        fill="currentColor"
      />
      <path d="m10 15.5 5.2-3.5L10 8.5v7Z" fill="white" />
    </svg>
  )
}

function TwitchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-3.5"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 3h15v10.2l-3.7 3.7h-3l-2.2 2.1H8.8V16.9H5V3Z"
        fill="currentColor"
      />
      <path d="M9.2 7.1h2v5h-2v-5Zm4.6 0h2v5h-2v-5Z" fill="white" />
    </svg>
  )
}

function PlatformIcon({ source }: { source: PlatformSource }) {
  const isYouTube = source === "YouTube"
  const iconClassName = isYouTube
    ? "bg-red-600 text-white"
    : "bg-[#9147ff] text-white"

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          className={`mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-sm ${iconClassName}`}
        >
          {isYouTube ? <YouTubeIcon /> : <TwitchIcon />}
        </span>
      </TooltipTrigger>
      <TooltipContent side="left">{source}</TooltipContent>
    </Tooltip>
  )
}

function AuthorName({
  author,
  source,
}: {
  author: string
  source: PlatformSource
}) {
  const className = source === "YouTube" ? "text-red-600" : "text-[#7f35ee]"

  return (
    <span className={`font-semibold ${className} dark:text-inherit`}>
      {author}
    </span>
  )
}

export function HomePage() {
  return (
    <section
      className="min-h-full bg-background p-2 text-foreground"
      aria-label="Main application view"
    >
      <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col gap-2">
        <header className="rounded-xl border bg-card px-2.5 py-2 shadow-sm">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <h1 className="text-sm font-semibold tracking-tight">
                Unified stream chat
              </h1>
              <p className="text-xs text-muted-foreground">
                Minimal desktop chat preview. UI only for now.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ButtonGroup>
                <ButtonGroupText>View</ButtonGroupText>
                <ButtonGroupSeparator />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Sparkles className="size-4" />
                      Highlights
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    Reserved for surfaced moments and moderation markers.
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm">
                      <Pause className="size-4" />
                      Pause
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>UI only. No feed control is wired yet.</TooltipContent>
                </Tooltip>
              </ButtonGroup>
            </div>
          </div>
        </header>

        <div className="grid min-h-0 flex-1 gap-2 lg:grid-cols-[minmax(0,1fr)_240px]">
          <section className="flex min-h-0 flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
            <Tabs defaultValue="chat" className="flex min-h-0 flex-1 flex-col gap-0">
              <div className="flex items-center justify-between gap-3 border-b px-2.5 py-1.5">
                <TabsList variant="line" className="gap-1">
                  <TabsTrigger value="chat">Chat</TabsTrigger>
                  <TabsTrigger value="paid">Donations & Subs</TabsTrigger>
                </TabsList>

                <ButtonGroup>
                  <Button variant="default" size="sm">
                    All
                  </Button>
                  <Button variant="outline" size="sm">
                    YouTube
                  </Button>
                  <Button variant="outline" size="sm">
                    Twitch
                  </Button>
                </ButtonGroup>
              </div>

              <TabsContent value="chat" className="mt-0 min-h-0 flex-1">
                <ScrollArea className="h-[min(72svh,640px)]">
                  <div className="flex flex-col px-1 py-0.5">
                    {chatMessages.map((message) => (
                      <article
                        key={message.id}
                        className="grid grid-cols-[20px_minmax(0,1fr)] gap-1.5 rounded-md px-1 py-0.5 text-[13px] leading-5 hover:bg-muted/60"
                      >
                        <PlatformIcon source={message.source} />

                        <p className="min-w-0 break-words text-[13px] text-foreground">
                          <AuthorName author={message.author} source={message.source} />
                          <span className="mx-1 text-[11px] text-muted-foreground">
                            {message.timestamp}
                          </span>
                          <span className="text-muted-foreground">:</span>{" "}
                          <span>
                            {message.text}
                          </span>
                        </p>
                      </article>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>

              <TabsContent value="paid" className="mt-0 min-h-0 flex-1">
                <ScrollArea className="h-[min(72svh,640px)]">
                  <div className="flex flex-col gap-1 px-1 py-0.5">
                    {paidMessages.map((message) => (
                      <article
                        key={message.id}
                        className="grid grid-cols-[20px_minmax(0,1fr)] gap-1.5 rounded-md border border-amber-500/20 bg-amber-500/5 px-1 py-1 text-[13px] leading-5"
                      >
                        <PlatformIcon source={message.source} />

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
                            <span className="inline-flex items-center rounded-sm bg-amber-500/15 px-1.5 py-0.5 font-medium text-amber-700 dark:text-amber-300">
                              {message.kind}
                            </span>
                            <AuthorName author={message.author} source={message.source} />
                            <span className="inline-flex items-center gap-1 font-medium text-foreground">
                              <BadgeDollarSign className="size-3.5 text-emerald-500" />
                              {message.value}
                            </span>
                            <span className="text-muted-foreground">
                              {message.timestamp}
                            </span>
                          </div>

                          <p className="mt-0.5 break-words text-[13px] text-foreground">
                            {message.text}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </section>

          <aside className="flex flex-col gap-2">
            <section className="rounded-xl border bg-card px-2.5 py-2 shadow-sm">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Snapshot
              </h2>
              <dl className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Sources</dt>
                  <dd className="font-medium">YouTube + Twitch</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Chat rows</dt>
                  <dd className="font-medium">{chatMessages.length}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">Paid rows</dt>
                  <dd className="font-medium">{paidMessages.length}</dd>
                </div>
              </dl>
            </section>

            <section className="rounded-xl border bg-card px-2.5 py-2 shadow-sm">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                Layout notes
              </h2>
              <p className="mt-3 text-sm text-muted-foreground">
                Chat stays dense and scannable, while paid events keep just enough
                emphasis to stand apart without turning into oversized cards.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </section>
  )
}
