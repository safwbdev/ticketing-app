<template>
  <main style="padding-top: 72px; min-height: 100vh;">

    <!-- Hero -->
    <section class="blog-hero section-padding" style="position:relative; overflow:hidden;">
      <div class="blog-hero-bg" />
      <v-container style="max-width:1400px; position:relative; z-index:1;">
        <v-row justify="center" class="text-center">
          <v-col cols="12" md="7">
            <p class="text-overline text-primary mb-2 fade-up" style="letter-spacing:0.14em;">TicketVault Blog</p>
            <h1 class="display-font blog-headline fade-up fade-up-delay-1 mb-4">
              Stories from the <span class="gradient-text">Front Row</span>
            </h1>
            <p class="text-body-1 fade-up fade-up-delay-2 mb-8" style="opacity:0.65; line-height:1.8; max-width:480px; margin:0 auto 2rem;">
              Insights on live events, ticketing technology, artist spotlights and the future of fan experiences.
            </p>
            <v-text-field
              v-model="searchQuery"
              placeholder="Search articles…"
              prepend-inner-icon="mdi-magnify"
              variant="solo"
              hide-details
              rounded="xl"
              density="comfortable"
              bg-color="surface"
              class="fade-up fade-up-delay-3"
              style="max-width:480px; margin:0 auto;"
            />
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Category filter -->
    <div class="blog-filter-strip">
      <v-container style="max-width:1400px;">
        <div class="d-flex align-center gap-2 overflow-x-auto py-1" style="scrollbar-width:none;">
          <v-chip-group v-model="activeCategory" mandatory selected-class="text-primary">
            <v-chip v-for="c in blogCategories" :key="c" :value="c" size="small" variant="tonal" filter style="white-space:nowrap;">{{ c }}</v-chip>
          </v-chip-group>
        </div>
      </v-container>
    </div>

    <v-container style="max-width:1400px;" class="py-12">

      <!-- Featured post -->
      <v-card class="featured-post-card mb-12 fade-up" rounded="2xl" @click="openPost(featuredPost)" style="cursor:pointer; overflow:hidden;">
        <v-row no-gutters>
          <v-col cols="12" md="6">
            <v-img :src="featuredPost.image" cover height="100%" style="min-height:320px;"
              gradient="to right, transparent 60%, rgba(18,18,26,0.95) 100%" />
          </v-col>
          <v-col cols="12" md="6" class="d-flex align-center">
            <div class="pa-8 pa-md-12">
              <div class="d-flex align-center gap-2 mb-4">
                <v-chip :color="featuredPost.catColor" size="x-small" class="font-weight-bold">{{ featuredPost.category }}</v-chip>
                <span class="text-caption" style="opacity:0.45;">{{ featuredPost.date }}</span>
                <span class="text-caption" style="opacity:0.3;">·</span>
                <span class="text-caption" style="opacity:0.45;">{{ featuredPost.readTime }}</span>
              </div>
              <h2 class="display-font text-h4 font-weight-bold mb-4" style="line-height:1.2;">{{ featuredPost.title }}</h2>
              <p class="text-body-1 mb-6" style="opacity:0.65; line-height:1.75;">{{ featuredPost.excerpt }}</p>
              <div class="d-flex align-center gap-3">
                <v-avatar size="36">
                  <v-img :src="featuredPost.authorAvatar" />
                </v-avatar>
                <div>
                  <p class="text-body-2 font-weight-bold mb-0">{{ featuredPost.author }}</p>
                  <p class="text-caption mb-0" style="opacity:0.45;">{{ featuredPost.authorRole }}</p>
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-card>

      <!-- Post grid -->
      <v-row>
        <v-col
          v-for="(post, i) in filteredPosts"
          :key="post.id"
          cols="12"
          sm="6"
          md="4"
          :class="`fade-up fade-up-delay-${Math.min(i+1,4)}`"
        >
          <v-card class="blog-card h-100" rounded="xl" @click="openPost(post)" style="cursor:pointer;">
            <v-img :src="post.image" cover height="200" gradient="to bottom, transparent 50%, rgba(10,10,15,0.85) 100%">
              <div class="pa-3 d-flex justify-space-between align-start">
                <v-chip :color="post.catColor" size="x-small" class="font-weight-bold">{{ post.category }}</v-chip>
              </div>
            </v-img>
            <div class="pa-5">
              <div class="d-flex align-center gap-2 mb-2">
                <span class="text-caption" style="opacity:0.4;">{{ post.date }}</span>
                <span class="text-caption" style="opacity:0.25;">·</span>
                <span class="text-caption" style="opacity:0.4;">{{ post.readTime }}</span>
              </div>
              <h3 class="display-font text-body-1 font-weight-bold mb-2 blog-post-title">{{ post.title }}</h3>
              <p class="text-body-2 mb-4 blog-post-excerpt" style="opacity:0.6; line-height:1.65;">{{ post.excerpt }}</p>
              <div class="d-flex align-center gap-2">
                <v-avatar size="28">
                  <v-img :src="post.authorAvatar" />
                </v-avatar>
                <span class="text-caption font-weight-medium">{{ post.author }}</span>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <!-- Empty state -->
      <div v-if="!filteredPosts.length && !searchQuery" class="text-center py-16">
        <v-icon size="64" style="opacity:0.1;" class="mb-4">mdi-newspaper-variant-outline</v-icon>
        <p class="display-font text-h6" style="opacity:0.4;">No posts in this category yet.</p>
      </div>
      <div v-else-if="!filteredPosts.length" class="text-center py-16">
        <v-icon size="64" style="opacity:0.1;" class="mb-4">mdi-magnify</v-icon>
        <p class="display-font text-h6" style="opacity:0.4;">No results for "{{ searchQuery }}"</p>
        <v-btn variant="text" color="primary" @click="searchQuery=''; activeCategory='All'">Clear search</v-btn>
      </div>

    </v-container>

    <!-- Article reader dialog -->
    <v-dialog v-model="articleDialog" max-width="780" scrollable>
      <v-card v-if="selectedPost" rounded="xl" style="overflow:hidden;">
        <v-img :src="selectedPost.image" cover height="300" gradient="to bottom, transparent 40%, rgba(10,10,15,1) 100%" />
        <div class="pa-6 pa-md-10 mt-n4" style="position:relative; z-index:1;">
          <div class="d-flex align-center gap-2 mb-3">
            <v-chip :color="selectedPost.catColor" size="x-small" class="font-weight-bold">{{ selectedPost.category }}</v-chip>
            <span class="text-caption" style="opacity:0.4;">{{ selectedPost.date }} · {{ selectedPost.readTime }}</span>
          </div>
          <h2 class="display-font text-h4 font-weight-bold mb-4" style="line-height:1.2;">{{ selectedPost.title }}</h2>
          <div class="d-flex align-center gap-3 mb-6">
            <v-avatar size="40" style="border:2px solid rgba(255,61,90,0.3);">
              <v-img :src="selectedPost.authorAvatar" />
            </v-avatar>
            <div>
              <p class="text-body-2 font-weight-bold mb-0">{{ selectedPost.author }}</p>
              <p class="text-caption mb-0" style="opacity:0.45;">{{ selectedPost.authorRole }}</p>
            </div>
            <v-spacer />
            <v-btn icon="mdi-close" variant="text" size="small" @click="articleDialog=false" />
          </div>
          <v-divider class="mb-6" style="border-color:rgba(255,255,255,0.08);" />
          <p v-for="(para, i) in selectedPost.body" :key="i" class="text-body-2 mb-5" style="opacity:0.75; line-height:1.9;">{{ para }}</p>
        </div>
      </v-card>
    </v-dialog>

  </main>
</template>

<script setup>
import { ref, computed } from 'vue'

const searchQuery    = ref('')
const activeCategory = ref('All')
const articleDialog  = ref(false)
const selectedPost   = ref(null)

const blogCategories = ['All', 'Industry', 'Product', 'Artist Spotlight', 'Culture', 'Tips']

const allPosts = [
  {
    id: 1, featured: false,
    title: 'How Blockchain is Making Fake Tickets a Thing of the Past',
    excerpt: 'We explain exactly how our cryptographic ticket verification works and why scalpers can\'t crack it.',
    category: 'Product', catColor: 'secondary',
    date: 'May 10, 2025', readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=75',
    author: 'Reza Fauzi', authorRole: 'CTO', authorAvatar: 'https://i.pravatar.cc/80?img=12',
    body: [
      'Every year, millions of fans worldwide lose money to counterfeit event tickets. The problem isn\'t just financial — it ruins experiences and erodes trust in the live events industry.',
      'At TicketVault, we built our ticketing infrastructure from the ground up with a single goal: make it mathematically impossible to issue a fake ticket. Here\'s how.',
      'When you purchase a ticket on TicketVault, our system generates a unique cryptographic hash — essentially a digital fingerprint — tied to your identity, the event, and the seat or admission tier. This hash is recorded on a private blockchain ledger that our venue partners can query in real time.',
      'At the gate, the scanner doesn\'t just check if a QR code looks right — it validates the full cryptographic signature against the live ledger. A duplicate or forged code will fail validation instantly, even if it looks pixel-perfect.',
      'Since launching in 2021, we\'ve processed over 2.4 million tickets with zero confirmed counterfeits. We\'re proud of that record, and we\'re committed to maintaining it as we scale across Southeast Asia.',
    ],
  },
  {
    id: 2, featured: false,
    title: 'ZYRA on Playing Her First Sold-Out Show in KL',
    excerpt: 'We sat down with rising Malaysian pop artist ZYRA ahead of her debut headline show to talk nerves, setlists and fan connection.',
    category: 'Artist Spotlight', catColor: 'primary',
    date: 'Apr 28, 2025', readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&q=75',
    author: 'Mei Lin Tan', authorRole: 'Head of Design', authorAvatar: 'https://i.pravatar.cc/80?img=31',
    body: [
      'ZYRA\'s debut headline show sold out in 11 minutes on TicketVault — a fact that still seems to surprise her when we bring it up.',
      '"I genuinely cried," she laughs. "I\'d been dreaming about that moment since I was fourteen. When I saw the notification that we\'d sold out, I had to sit on the floor for a bit."',
      'The 23-year-old artist, born Azra Zainudin, has spent the past two years building an audience through original releases on streaming platforms and a fiercely loyal social media following. Her debut EP racked up 8 million streams in its first month.',
      'Her sound — a blend of atmospheric R&B, Malay lyricism and cinematic production — has drawn comparisons to Lorde and Yuna, though she bristles gently at the comparison. "I love both of them. But I\'m trying to sound like myself."',
      'For the show, ZYRA worked with lighting director Hafiz Ariff to create an immersive visual experience that mirrors the emotional arc of the EP. "I wanted it to feel like a film you can stand inside," she explains.',
    ],
  },
  {
    id: 3, featured: false,
    title: '7 Tips for Scoring Tickets to Sold-Out Events',
    excerpt: 'Insider tactics — completely legit — for getting into shows that seem impossible to access.',
    category: 'Tips', catColor: 'warning',
    date: 'Apr 14, 2025', readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&q=75',
    author: 'Nadira Hanum', authorRole: 'CEO', authorAvatar: 'https://i.pravatar.cc/80?img=47',
    body: [
      'Sold-out events feel like locked doors. But there are almost always legitimate ways in — you just need to know where to look.',
      '1. Turn on TicketVault Alerts immediately. When you save an event, you\'ll be the first to know if tickets are released, transferred back, or if new allocations drop.',
      '2. Check the day of the show. Organisers often release holds and complimentary blocks 4–6 hours before doors open. These go fast, so have the app ready.',
      '3. Follow the venue\'s own social accounts. Venues occasionally run exclusive giveaways or last-minute offers that bypass the main sale.',
      '4. Look for official fan clubs. Many artists have presale codes reserved for members — joining is usually free or very cheap.',
      '5. Watch for transfer listings. TicketVault\'s verified transfer market lets existing ticket holders relist at face value. Set an alert and check regularly.',
      '6. Be flexible on ticket type. Sometimes floor tickets sell out while seated sections still have availability. You might be surprised how good the view actually is.',
      '7. Show up at the box office. Occasionally, cancellations mean unclaimed tickets are sold at the door. It\'s a long shot, but it works more than you\'d think.',
    ],
  },
  {
    id: 4, featured: false,
    title: 'The Rise of Immersive Events: What Fans Really Want in 2025',
    excerpt: 'From multi-sensory festivals to tech-driven venue experiences — we analyse the shift in what audiences expect from live events.',
    category: 'Industry', catColor: 'info',
    date: 'Mar 30, 2025', readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800&q=75',
    author: 'Arjun Krishnan', authorRole: 'Head of Partnerships', authorAvatar: 'https://i.pravatar.cc/80?img=60',
    body: [
      'Post-pandemic, audiences came back to live events with different expectations. The bar for "memorable" had been raised by years of cinematic home content and intimate online experiences.',
      'Our data at TicketVault tells a clear story: immersive, multi-sensory events significantly outperform traditional formats in repeat attendance and social sharing. Attendees at immersive events are 2.3x more likely to buy tickets to the same organiser\'s next event.',
      'What does immersive mean in practice? It ranges from sophisticated lighting and spatial audio design, to interactive art installations, to AI-generated personalised visuals synced to the main stage performance.',
      'The most forward-thinking venues in our network are investing in flexible architecture — spaces that can be reconfigured for seated concerts, standing festivals, gallery-style art events, and branded experiences within the same walls.',
      'For organisers, the takeaway is clear: the experience around the performance is now as important as the performance itself. Fans come for the artist, but they return — and they tell their friends — because of how the whole night felt.',
    ],
  },
  {
    id: 5, featured: false,
    title: 'Inside TicketVault\'s New Seat Map Technology',
    excerpt: 'We rebuilt our seat selection experience from scratch. Here\'s what we learned and why it took 18 months.',
    category: 'Product', catColor: 'secondary',
    date: 'Mar 5, 2025', readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=75',
    author: 'Reza Fauzi', authorRole: 'CTO', authorAvatar: 'https://i.pravatar.cc/80?img=12',
    body: [
      'Seat selection is the most technically complex part of buying an event ticket online. You\'re managing real-time inventory locks, concurrent user sessions, complex venue geometries, and a user interface that needs to work flawlessly on a 5-inch phone screen at 11pm when a sale opens.',
      'Our original seat map, built in 2022, was good enough for our early scale. By 2024, it was the single biggest source of support tickets and customer frustration. We made the call to rebuild it completely.',
      'The new system — which shipped in February 2025 — is built on a custom WebGL renderer that can handle venues with up to 80,000 seats without any performance degradation, even on mid-range Android devices.',
      'We also introduced real-time social proof: you can see (in an anonymised way) which sections are being browsed most heavily, helping you make faster, more confident decisions.',
      'Since launch, our seat selection abandonment rate has dropped by 42% and average time-to-purchase has decreased from 4.2 minutes to 1.8 minutes. We\'re proud of this one.',
    ],
  },
  {
    id: 6, featured: false,
    title: 'Why Live Music Is More Important Than Ever for Mental Health',
    excerpt: 'Research increasingly shows the profound psychological benefits of shared live experiences. We dig into the science.',
    category: 'Culture', catColor: 'success',
    date: 'Feb 18, 2025', readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&q=75',
    author: 'Mei Lin Tan', authorRole: 'Head of Design', authorAvatar: 'https://i.pravatar.cc/80?img=31',
    body: [
      'A growing body of research suggests that attending live events — music concerts in particular — has measurable positive effects on mental wellbeing, loneliness, and even cognitive function.',
      'A 2023 study from Deakin University found that regular concert attendance was associated with a 25% reduction in feelings of loneliness and a 75% increase in feelings of wellbeing, even when controlling for baseline mental health.',
      'The mechanism appears to be a combination of factors: the neurological effect of music itself (which triggers dopamine and oxytocin release), the physical experience of shared emotion in a crowd, and the ritual nature of planning and anticipating an event.',
      '"We evolved to make music and to experience it together," says Dr. Rupert Till of the University of Huddersfield. "Concerts tap into something ancient and deeply human about how we bond."',
      'At TicketVault, this research reinforces what we already believe: helping people get to more live events isn\'t just a commercial mission. It\'s a genuinely meaningful one.',
    ],
  },
]

const featuredPost = {
  id: 0,
  title: 'The State of Live Events in Malaysia: 2025 Report',
  excerpt: 'We analysed 2.4 million ticket purchases, surveyed 12,000 fans and spoke to 80 organisers. Here\'s what we found.',
  category: 'Industry', catColor: 'accent',
  date: 'May 15, 2025', readTime: '12 min read',
  image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=1200&q=80',
  author: 'Nadira Hanum', authorRole: 'CEO', authorAvatar: 'https://i.pravatar.cc/80?img=47',
  body: [
    'Malaysia\'s live events industry has experienced a dramatic resurgence. In 2024, total ticket revenue grew 67% year-on-year — surpassing 2019 pre-pandemic levels for the first time.',
    'Our annual State of Live Events report draws on data from 2.4 million TicketVault transactions, responses from 12,000 fans across age groups, and qualitative interviews with 80 event organisers ranging from independent promoters to major venue operators.',
    'Key finding: Malaysian fans are spending more per event, but attending fewer events overall. Average spend per ticket has increased 28% since 2022, while attendance frequency has dipped 12%. Fans are being more selective — but investing more when they commit.',
    'Music continues to dominate, accounting for 58% of all tickets sold. But the fastest-growing category is immersive and experiential events, which grew 240% in 2024 and now represents 11% of our total volume.',
    'Geographically, Kuala Lumpur accounts for 71% of all tickets. But Penang and Johor Bahru are growing rapidly, each up over 80% year-on-year, driven by regional venue investment and increasing willingness to travel for events.',
    'For organisers, the data points to a clear opportunity: fans are ready to spend, but they demand quality, convenience and trust. The platforms and promoters who deliver all three will capture a disproportionate share of the next decade of growth.',
  ],
}

const filteredPosts = computed(() => {
  let list = allPosts
  if (activeCategory.value !== 'All') list = list.filter(p => p.category === activeCategory.value)
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    list = list.filter(p => p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q))
  }
  return list
})

function openPost(post) { selectedPost.value = post; articleDialog.value = true }
</script>

<style scoped>
.blog-hero { background: rgba(255,255,255,0.005); }
.blog-hero-bg {
  position:absolute; inset:0;
  background:
    radial-gradient(ellipse 60% 70% at 50% 0%, rgba(255,61,90,0.08) 0%, transparent 60%),
    radial-gradient(ellipse 40% 40% at 80% 80%, rgba(123,97,255,0.06) 0%, transparent 60%);
}
.blog-headline { font-size:clamp(2.2rem, 5vw, 3.8rem); font-weight:800; line-height:1.1; }

.blog-filter-strip {
  border-top:1px solid rgba(255,255,255,0.05);
  border-bottom:1px solid rgba(255,255,255,0.05);
  background:rgba(255,255,255,0.02);
  position:sticky; top:72px; z-index:10;
  backdrop-filter:blur(16px);
}

.featured-post-card {
  border:1px solid rgba(255,255,255,0.07);
  background:rgb(var(--v-theme-surface)) !important;
  transition:box-shadow 220ms ease;
}
.featured-post-card:hover { box-shadow:0 24px 60px rgba(0,0,0,0.4) !important; }

.blog-card {
  background:rgb(var(--v-theme-surface)) !important;
  border:1px solid rgba(255,255,255,0.05);
  transition:transform 220ms ease, box-shadow 220ms ease;
}
.blog-card:hover { transform:translateY(-6px); box-shadow:0 20px 50px rgba(0,0,0,0.3) !important; }

.blog-post-title {
  display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; line-height:1.4;
}
.blog-post-excerpt {
  display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden;
}
</style>
