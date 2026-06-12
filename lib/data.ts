export type Role = "creator" | "writer" | "investor"

export type StoryType = "Full Screenplay" | "Treatment" | "Synopsis" | "Idea"
export type StoryStatus = "Published" | "Trending" | "Optioned" | "In Production" | "Released"
export type ProjectStatus =
  | "Seeking Funding"
  | "Pre-Production"
  | "Filming"
  | "Post-Production"
  | "Released"

export interface Person {
  id: string
  name: string
  role: Role
  avatar: string
  bio: string
  location: string
  tagline?: string
}

export interface Writer extends Person {
  role: "writer"
  specialties: string[]
  stats: {
    published: number
    optioned: number
    inProduction: number
    released: number
    totalViews: number
    totalLikes: number
  }
  badges: string[]
}

export interface Creator extends Person {
  role: "creator"
  yearsExperience: number
  genres: string[]
  stats: {
    inDevelopment: number
    released: number
    teamMembers: number
    budgetManaged: string
  }
}

export interface Investor extends Person {
  role: "investor"
  company: string
  isInstitution: boolean
  investmentRange: string
  preferredGenres: string[]
  stats: {
    filmsFunded: number
    totalInvested: string
    profitable: number
    successRate: number
    roi: number
  }
}

export interface Story {
  id: string
  title: string
  cover: string
  type: StoryType
  genres: string[]
  status: StoryStatus
  writerId: string
  publishedAgo: string
  description: string
  lengthPages: number
  views: number
  likes: number
  optioned: number
  filmmakersInterested: number
  comments: number
  trendingRank?: number
}

export interface Project {
  id: string
  title: string
  hero: string
  status: ProjectStatus
  basedOnStoryId: string
  creatorId: string
  description: string
  genres: string[]
  budgetNeeded: number
  funded: number
  investorCount: number
  teamSize: number
  startDate: string
  estCompletion: string
  daysIn?: number
  director: string
  producer: string
}

export interface ActivityItem {
  id: string
  type: "adapting" | "published" | "invested" | "trending" | "viewed"
  text: string
  personId: string
  timeAgo: string
}

export interface NotificationItem {
  id: string
  forRole: Role
  text: string
  timeAgo: string
  unread: boolean
}

export const GENRES = [
  "Drama",
  "Thriller",
  "Romance",
  "Crime",
  "Sci-Fi",
  "Action",
  "Comedy",
  "Historical",
  "Political",
  "Family",
]

export const writers: Writer[] = [
  {
    id: "w1",
    name: "Chioma Eze",
    role: "writer",
    avatar: "/people/chioma.png",
    bio: "Award-winning screenwriter exploring power, identity, and the streets of Lagos.",
    location: "Lagos, Nigeria",
    tagline: "Your story deserves to be a film",
    specialties: ["Drama", "Political", "Thriller"],
    stats: {
      published: 12,
      optioned: 3,
      inProduction: 1,
      released: 2,
      totalViews: 48200,
      totalLikes: 6100,
    },
    badges: ["Trending Writer", "Published 10+ Stories", "Optioned x3"],
  },
  {
    id: "w2",
    name: "Zainab Bello",
    role: "writer",
    avatar: "/people/zainab.png",
    bio: "Romance and historical fiction storyteller from Kano.",
    location: "Kano, Nigeria",
    specialties: ["Romance", "Historical", "Family"],
    stats: {
      published: 8,
      optioned: 1,
      inProduction: 0,
      released: 1,
      totalViews: 21400,
      totalLikes: 3200,
    },
    badges: ["Rising Voice", "Most Liked Romance"],
  },
]

export const creators: Creator[] = [
  {
    id: "c1",
    name: "Tunde Adewale",
    role: "creator",
    avatar: "/people/tunde.png",
    bio: "Director & producer telling bold African stories for the world.",
    location: "Lagos, Nigeria",
    tagline: "Find the perfect story to bring to life",
    yearsExperience: 9,
    genres: ["Drama", "Thriller", "Action"],
    stats: {
      inDevelopment: 3,
      released: 4,
      teamMembers: 18,
      budgetManaged: "₦420M",
    },
  },
  {
    id: "c2",
    name: "David Okoro",
    role: "creator",
    avatar: "/people/david.png",
    bio: "Independent filmmaker focused on sci-fi and Afrofuturism.",
    location: "Abuja, Nigeria",
    yearsExperience: 5,
    genres: ["Sci-Fi", "Action"],
    stats: {
      inDevelopment: 2,
      released: 1,
      teamMembers: 9,
      budgetManaged: "₦95M",
    },
  },
]

export const investors: Investor[] = [
  {
    id: "i1",
    name: "Amara Capital",
    role: "investor",
    avatar: "/people/amara.png",
    bio: "We back transformative African stories with patient capital and a global distribution network.",
    location: "Lagos, Nigeria",
    tagline: "Invest in stories that matter",
    company: "Amara Capital Partners",
    isInstitution: true,
    investmentRange: "₦100M - ₦500M",
    preferredGenres: ["Drama", "Thriller", "Historical"],
    stats: {
      filmsFunded: 12,
      totalInvested: "₦2.5B",
      profitable: 8,
      successRate: 67,
      roi: 142,
    },
  },
  {
    id: "i2",
    name: "Emeka Obi",
    role: "investor",
    avatar: "/people/emeka.png",
    bio: "Angel investor with a passion for genre cinema and emerging directors.",
    location: "Port Harcourt, Nigeria",
    company: "Individual Investor",
    isInstitution: false,
    investmentRange: "₦20M - ₦150M",
    preferredGenres: ["Action", "Sci-Fi", "Crime"],
    stats: {
      filmsFunded: 6,
      totalInvested: "₦480M",
      profitable: 4,
      successRate: 66,
      roi: 118,
    },
  },
]

export const stories: Story[] = [
  {
    id: "s1",
    title: "The Lagos Uprising",
    cover: "/stories/lagos-uprising.png",
    type: "Full Screenplay",
    genres: ["Drama", "Political"],
    status: "Trending",
    writerId: "w1",
    publishedAgo: "3 weeks ago",
    description:
      "When a power outage paralyzes Lagos for seven days, a young market trader becomes the unlikely face of a movement that shakes the corridors of power. A sweeping political drama about ordinary people and extraordinary courage.",
    lengthPages: 120,
    views: 1234,
    likes: 342,
    optioned: 2,
    filmmakersInterested: 5,
    comments: 12,
    trendingRank: 1,
  },
  {
    id: "s2",
    title: "Midnight Market",
    cover: "/stories/midnight-market.png",
    type: "Full Screenplay",
    genres: ["Crime", "Thriller"],
    status: "Optioned",
    writerId: "w1",
    publishedAgo: "1 month ago",
    description:
      "A detective with everything to lose chases a smuggling ring through the rain-soaked night markets of Lagos. Neon-noir tension meets the pulse of the city.",
    lengthPages: 108,
    views: 892,
    likes: 210,
    optioned: 1,
    filmmakersInterested: 3,
    comments: 8,
    trendingRank: 3,
  },
  {
    id: "s3",
    title: "Sahara Bride",
    cover: "/stories/sahara-bride.png",
    type: "Treatment",
    genres: ["Romance", "Drama"],
    status: "Published",
    writerId: "w2",
    publishedAgo: "2 weeks ago",
    description:
      "Across the dunes of the north, two souls from rival families find each other on the eve of a marriage neither chose. A lush, sweeping romance about freedom and fate.",
    lengthPages: 45,
    views: 654,
    likes: 188,
    optioned: 0,
    filmmakersInterested: 2,
    comments: 5,
    trendingRank: 5,
  },
  {
    id: "s4",
    title: "Echoes of Benin",
    cover: "/stories/echoes-of-benin.png",
    type: "Full Screenplay",
    genres: ["Historical", "Drama"],
    status: "In Production",
    writerId: "w2",
    publishedAgo: "2 months ago",
    description:
      "An epic retelling of the Benin Kingdom at the height of its power, seen through the eyes of a young bronze caster who must protect his people's legacy.",
    lengthPages: 134,
    views: 1580,
    likes: 401,
    optioned: 1,
    filmmakersInterested: 6,
    comments: 19,
    trendingRank: 2,
  },
  {
    id: "s5",
    title: "Neon Hustle",
    cover: "/stories/neon-hustle.png",
    type: "Synopsis",
    genres: ["Sci-Fi", "Action"],
    status: "Published",
    writerId: "w1",
    publishedAgo: "5 days ago",
    description:
      "In a 2099 Lagos run by data cartels, a teenage hacker discovers a glitch that could free the city — or burn it down. Afrofuturist adrenaline from start to finish.",
    lengthPages: 18,
    views: 432,
    likes: 97,
    optioned: 0,
    filmmakersInterested: 4,
    comments: 6,
    trendingRank: 4,
  },
  {
    id: "s6",
    title: "The Last Harvest",
    cover: "/stories/the-last-harvest.png",
    type: "Idea",
    genres: ["Family", "Drama"],
    status: "Published",
    writerId: "w2",
    publishedAgo: "1 week ago",
    description:
      "A grandfather and his estranged grandson have one season to save the family farm — and each other. A tender story of roots, soil, and second chances.",
    lengthPages: 6,
    views: 287,
    likes: 64,
    optioned: 0,
    filmmakersInterested: 1,
    comments: 3,
  },
]

export const projects: Project[] = [
  {
    id: "p1",
    title: "The Lagos Uprising",
    hero: "/projects/lagos-set.png",
    status: "Filming",
    basedOnStoryId: "s1",
    creatorId: "c1",
    description:
      "A gritty, large-scale adaptation shot on location across Lagos. We're bringing Chioma's screenplay to life with a stellar ensemble cast and an authentic street aesthetic.",
    genres: ["Drama", "Political"],
    budgetNeeded: 5000000,
    funded: 2500000,
    investorCount: 3,
    teamSize: 8,
    startDate: "Mar 2026",
    estCompletion: "Sep 2026",
    daysIn: 14,
    director: "Tunde Adewale",
    producer: "Ngozi Hart",
  },
  {
    id: "p2",
    title: "Desert Vows",
    hero: "/projects/desert-shoot.png",
    status: "Seeking Funding",
    basedOnStoryId: "s3",
    creatorId: "c2",
    description:
      "A visually sweeping romance adapted from Sahara Bride. We aim to shoot across the northern dunes with a focus on natural light and intimate performances.",
    genres: ["Romance", "Drama"],
    budgetNeeded: 8000000,
    funded: 1200000,
    investorCount: 1,
    teamSize: 5,
    startDate: "Aug 2026",
    estCompletion: "Feb 2027",
    director: "David Okoro",
    producer: "Bola Smith",
  },
  {
    id: "p3",
    title: "Echoes of Benin",
    hero: "/stories/echoes-of-benin.png",
    status: "Pre-Production",
    basedOnStoryId: "s4",
    creatorId: "c1",
    description:
      "An ambitious historical epic. Currently casting and building sets for the Benin palace sequences. Seeking final tranche of funding to begin principal photography.",
    genres: ["Historical", "Drama"],
    budgetNeeded: 15000000,
    funded: 9000000,
    investorCount: 4,
    teamSize: 12,
    startDate: "Nov 2026",
    estCompletion: "Aug 2027",
    director: "Tunde Adewale",
    producer: "Femi Cole",
  },
]

export const activity: ActivityItem[] = [
  {
    id: "a1",
    type: "adapting",
    text: "Tunde Adewale is making a film from 'The Lagos Uprising'",
    personId: "c1",
    timeAgo: "2h",
  },
  {
    id: "a2",
    type: "published",
    text: "Chioma Eze published a new story 'Neon Hustle'",
    personId: "w1",
    timeAgo: "5h",
  },
  {
    id: "a3",
    type: "invested",
    text: "Amara Capital invested ₦9M in 'Echoes of Benin'",
    personId: "i1",
    timeAgo: "1d",
  },
  {
    id: "a4",
    type: "trending",
    text: "'The Lagos Uprising' is #1 trending this week",
    personId: "w1",
    timeAgo: "1d",
  },
  {
    id: "a5",
    type: "viewed",
    text: "David Okoro viewed 'Sahara Bride'",
    personId: "c2",
    timeAgo: "2d",
  },
]

export const notifications: NotificationItem[] = [
  { id: "n1", forRole: "writer", text: "Tunde Adewale wants to adapt your story 'The Lagos Uprising'", timeAgo: "1h", unread: true },
  { id: "n2", forRole: "writer", text: "Your story is trending (#1 this week)", timeAgo: "3h", unread: true },
  { id: "n3", forRole: "writer", text: "Amara Capital viewed your story 'Midnight Market'", timeAgo: "1d", unread: false },
  { id: "n4", forRole: "creator", text: "Zainab Bello uploaded a new story matching your preferences", timeAgo: "2h", unread: true },
  { id: "n5", forRole: "creator", text: "Amara Capital is interested in your project 'The Lagos Uprising'", timeAgo: "6h", unread: true },
  { id: "n6", forRole: "creator", text: "Your project hit 50% funding (₦2.5M)", timeAgo: "1d", unread: false },
  { id: "n7", forRole: "investor", text: "'Echoes of Benin' you're invested in hit a milestone", timeAgo: "4h", unread: true },
  { id: "n8", forRole: "investor", text: "New project matching your preferences: 'Desert Vows'", timeAgo: "1d", unread: true },
  { id: "n9", forRole: "investor", text: "Tunde Adewale updated project status to Filming", timeAgo: "2d", unread: false },
]

export const allPeople: Person[] = [...writers, ...creators, ...investors]

export function getPerson(id: string): Person | undefined {
  return allPeople.find((p) => p.id === id)
}

export function getWriter(id: string): Writer | undefined {
  return writers.find((w) => w.id === id)
}

export function getStory(id: string): Story | undefined {
  return stories.find((s) => s.id === id)
}

export function getCreator(id: string): Creator | undefined {
  return creators.find((c) => c.id === id)
}

export const roleMeta: Record<
  Role,
  { label: string; pillar: string; color: string; description: string }
> = {
  creator: {
    label: "Filmmaker",
    pillar: "Creators",
    color: "primary",
    description: "Find stories and investors in one place",
  },
  writer: {
    label: "Writer",
    pillar: "Stories",
    color: "coral",
    description: "Get discovered. See your stories become films",
  },
  investor: {
    label: "Investor",
    pillar: "Capital",
    color: "emerald",
    description: "Invest in entertainment with transparency and ease",
  },
}

export function formatNaira(amount: number): string {
  if (amount >= 1_000_000_000) return `₦${(amount / 1_000_000_000).toFixed(1)}B`
  if (amount >= 1_000_000) return `₦${(amount / 1_000_000).toFixed(amount % 1_000_000 === 0 ? 0 : 1)}M`
  if (amount >= 1_000) return `₦${(amount / 1_000).toFixed(0)}k`
  return `₦${amount}`
}

export function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`
  return `${n}`
}
