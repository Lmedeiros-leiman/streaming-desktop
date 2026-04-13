export type YouTubeLiveApiTransport = 'REST' | 'gRPC server streaming'

export type YouTubeLiveApiMethod = Readonly<{
  id: string
  name: string
  httpMethod?: 'GET' | 'POST' | 'PUT' | 'DELETE'
  path?: string
  transport: YouTubeLiveApiTransport
  description: string
  sourceUrl: string
}>

export type YouTubeLiveApiResource = Readonly<{
  id: string
  name: string
  description: string
  sourceUrl: string
  methods: readonly YouTubeLiveApiMethod[]
}>

export type YouTubeLiveGrpcValidity = Readonly<{
  resourceMethod: 'liveChatMessages.streamList'
  apiSupportsGrpc: boolean
  recommendedElectronRuntime: 'main-process-or-preload-bridge'
  rendererDirectUse: 'not-recommended'
  verdict: string
  rationale: readonly string[]
  sourceUrls: readonly string[]
  inferenceNote: string
}>

export type YouTubeLiveApiReference = Readonly<{
  title: string
  docsUrl: string
  baseRestUrl: string
  summary: string
  resources: readonly YouTubeLiveApiResource[]
  grpcValidity: YouTubeLiveGrpcValidity
  referenceNotes: readonly string[]
}>

const apiReferenceUrl = 'https://developers.google.com/youtube/v3/live/docs'
const streamingGuideUrl = 'https://developers.google.com/youtube/v3/live/streaming-live-chat'

export const youtubeLiveApiReference: YouTubeLiveApiReference = {
  title: 'YouTube Live Streaming API',
  docsUrl: apiReferenceUrl,
  baseRestUrl: 'https://www.googleapis.com/youtube/v3',
  summary:
    'Official resource map for scheduling broadcasts, managing live streams, moderating live chat, and listing Super Chat activity.',
  resources: [
    {
      id: 'liveBroadcasts',
      name: 'LiveBroadcasts',
      description:
        'Represents a live event that will be streamed on YouTube and controls its lifecycle.',
      sourceUrl: apiReferenceUrl,
      methods: [
        {
          id: 'liveBroadcasts.bind',
          name: 'bind',
          httpMethod: 'POST',
          path: '/liveBroadcasts/bind',
          transport: 'REST',
          description:
            'Binds a broadcast to a stream or removes an existing binding.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveBroadcasts.delete',
          name: 'delete',
          httpMethod: 'DELETE',
          path: '/liveBroadcasts',
          transport: 'REST',
          description: 'Deletes a broadcast.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveBroadcasts.insert',
          name: 'insert',
          httpMethod: 'POST',
          path: '/liveBroadcasts',
          transport: 'REST',
          description: 'Creates a broadcast.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveBroadcasts.list',
          name: 'list',
          httpMethod: 'GET',
          path: '/liveBroadcasts',
          transport: 'REST',
          description: 'Returns broadcasts that match the request parameters.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveBroadcasts.transition',
          name: 'transition',
          httpMethod: 'POST',
          path: '/liveBroadcasts/transition',
          transport: 'REST',
          description:
            'Changes the status of a live broadcast and starts the processes associated with the new status.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveBroadcasts.update',
          name: 'update',
          httpMethod: 'PUT',
          path: '/liveBroadcasts',
          transport: 'REST',
          description: 'Updates a broadcast.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveBroadcasts.cuepoint',
          name: 'cuepoint',
          httpMethod: 'POST',
          path: '/liveBroadcasts/cuepoint',
          transport: 'REST',
          description: 'Inserts a cuepoint that can trigger an ad break.',
          sourceUrl: apiReferenceUrl,
        },
      ],
    },
    {
      id: 'liveChatBans',
      name: 'LiveChatBans',
      description:
        'Represents a user ban within a specific YouTube live chat.',
      sourceUrl: apiReferenceUrl,
      methods: [
        {
          id: 'liveChatBans.delete',
          name: 'delete',
          httpMethod: 'DELETE',
          path: '/liveChat/bans',
          transport: 'REST',
          description:
            'Removes a ban so a user can rejoin the live chat.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveChatBans.insert',
          name: 'insert',
          httpMethod: 'POST',
          path: '/liveChat/bans',
          transport: 'REST',
          description: 'Bans a user from participating in the live chat.',
          sourceUrl: apiReferenceUrl,
        },
      ],
    },
    {
      id: 'liveChatMessages',
      name: 'LiveChatMessages',
      description:
        'Represents live chat messages and chat-related events for an active broadcast.',
      sourceUrl: 'https://developers.google.com/youtube/v3/live/docs/liveChatMessages',
      methods: [
        {
          id: 'liveChatMessages.delete',
          name: 'delete',
          httpMethod: 'DELETE',
          path: '/liveChat/messages',
          transport: 'REST',
          description: 'Deletes a live chat message.',
          sourceUrl: 'https://developers.google.com/youtube/v3/live/docs/liveChatMessages/delete',
        },
        {
          id: 'liveChatMessages.insert',
          name: 'insert',
          httpMethod: 'POST',
          path: '/liveChat/messages',
          transport: 'REST',
          description: 'Adds a message or poll content to a live chat.',
          sourceUrl: 'https://developers.google.com/youtube/v3/live/docs/liveChatMessages/insert',
        },
        {
          id: 'liveChatMessages.list',
          name: 'list',
          httpMethod: 'GET',
          path: '/liveChat/messages',
          transport: 'REST',
          description: 'Lists live chat messages for a specific chat.',
          sourceUrl: 'https://developers.google.com/youtube/v3/live/docs/liveChatMessages/list',
        },
        {
          id: 'liveChatMessages.streamList',
          name: 'streamList',
          transport: 'gRPC server streaming',
          description:
            'Opens a low-latency server-streaming connection for receiving live chat messages.',
          sourceUrl: 'https://developers.google.com/youtube/v3/live/docs/liveChatMessages/streamList',
        },
        {
          id: 'liveChatMessages.transition',
          name: 'transition',
          httpMethod: 'POST',
          path: '/liveChat/messages/transition',
          transport: 'REST',
          description: 'Transitions the state of a live chat message.',
          sourceUrl: 'https://developers.google.com/youtube/v3/live/docs/liveChatMessages/transition',
        },
      ],
    },
    {
      id: 'liveChatModerators',
      name: 'LiveChatModerators',
      description:
        'Represents moderators who can manage participants and messages in a live chat.',
      sourceUrl: apiReferenceUrl,
      methods: [
        {
          id: 'liveChatModerators.delete',
          name: 'delete',
          httpMethod: 'DELETE',
          path: '/liveChat/moderators',
          transport: 'REST',
          description: 'Removes a moderator from the chat.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveChatModerators.insert',
          name: 'insert',
          httpMethod: 'POST',
          path: '/liveChat/moderators',
          transport: 'REST',
          description: 'Adds a moderator to the chat.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveChatModerators.list',
          name: 'list',
          httpMethod: 'GET',
          path: '/liveChat/moderators',
          transport: 'REST',
          description: 'Lists moderators for a live chat.',
          sourceUrl: apiReferenceUrl,
        },
      ],
    },
    {
      id: 'liveStreams',
      name: 'LiveStreams',
      description:
        'Represents the inbound video stream that supplies content to one or more broadcasts.',
      sourceUrl: apiReferenceUrl,
      methods: [
        {
          id: 'liveStreams.delete',
          name: 'delete',
          httpMethod: 'DELETE',
          path: '/liveStreams',
          transport: 'REST',
          description: 'Deletes a video stream.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveStreams.insert',
          name: 'insert',
          httpMethod: 'POST',
          path: '/liveStreams',
          transport: 'REST',
          description: 'Creates a video stream.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveStreams.list',
          name: 'list',
          httpMethod: 'GET',
          path: '/liveStreams',
          transport: 'REST',
          description: 'Returns video streams that match the request parameters.',
          sourceUrl: apiReferenceUrl,
        },
        {
          id: 'liveStreams.update',
          name: 'update',
          httpMethod: 'PUT',
          path: '/liveStreams',
          transport: 'REST',
          description: 'Updates a video stream.',
          sourceUrl: apiReferenceUrl,
        },
      ],
    },
    {
      id: 'superChatEvents',
      name: 'SuperChatEvents',
      description:
        'Represents paid Super Chat purchases from recent live streams on a channel.',
      sourceUrl: apiReferenceUrl,
      methods: [
        {
          id: 'superChatEvents.list',
          name: 'list',
          httpMethod: 'GET',
          path: '/superChatEvents',
          transport: 'REST',
          description:
            "Lists Super Chat events from a channel's live streams in the previous 30 days.",
          sourceUrl: apiReferenceUrl,
        },
      ],
    },
  ],
  grpcValidity: {
    resourceMethod: 'liveChatMessages.streamList',
    apiSupportsGrpc: true,
    recommendedElectronRuntime: 'main-process-or-preload-bridge',
    rendererDirectUse: 'not-recommended',
    verdict:
      'Valid for Electron, but best implemented in the Electron main process or behind a preload bridge rather than directly in the renderer.',
    rationale: [
      'The official Streaming Live Chat guide documents a gRPC client flow and explicitly points to Node.js gRPC client generation.',
      'Electron main processes run in Node, which aligns with the documented Node.js gRPC client path.',
      'The renderer in this project is intentionally isolated from direct platform APIs, so a preload or app service boundary is the safer integration point.',
    ],
    sourceUrls: [
      'https://developers.google.com/youtube/v3/live/docs/liveChatMessages/streamList',
      streamingGuideUrl,
    ],
    inferenceNote:
      'The YouTube docs confirm gRPC support and Node.js client generation, but the Electron-specific recommendation is an architectural inference based on Electron process boundaries.',
  },
  referenceNotes: [
    'The current resource summary lists six resource groups: LiveBroadcasts, LiveChatBans, LiveChatMessages, LiveChatModerators, LiveStreams, and SuperChatEvents.',
    'The page summary still mentions sponsors as fan interaction context, but sponsors is not listed as a current top-level resource in the reference navigation.',
    'Cuepoints are covered as a method on LiveBroadcasts rather than as a separate resource.',
  ],
}
