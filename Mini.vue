<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import MartProductCard from '../components/MartProductCard.vue'
import strawberriesImage from '../assets/mart/strawberries.jpg'
import oatMilkImage from '../assets/mart/oat-milk.jpg'
import croissantsImage from '../assets/mart/croissants.jpg'
import avocadosImage from '../assets/mart/avocados.jpg'
import pastaImage from '../assets/mart/pasta.jpg'
import tulipsImage from '../assets/mart/tulips.jpg'
import berriesImage from '../assets/mart/berries.jpg'
import chocolateImage from '../assets/mart/chocolate.jpg'
import honeyImage from '../assets/mart/honey.jpg'
import soapImage from '../assets/mart/soap.jpg'
import yogurtImage from '../assets/mart/yogurt.jpg'
import cookiesImage from '../assets/mart/cookies.jpg'

const route = useRoute()
const router = useRouter()
const searchText = ref('')
const cartCount = ref(0)
const notice = ref('')
const registrationPassword = ref('')
const registrationConfirmation = ref('')
const categories = [
  { name: 'Fresh food', slug: 'fresh-food', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLEWt2DUPIrqPBc3ReGKJndUn5UaiQxsF6Fsk8R09YjocP8r63kr0ua4o&s=10', color: 'mint' },
  { name: 'Bakery', slug: 'bakery', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUZINTt4rEV6ETDgK-VpbEKz2uprD-8yWg34zUMdn5gw&s=10', color: 'peach' },
  { name: 'Drinks', slug: 'drinks', image: 'https://media.istockphoto.com/id/1303977605/photo/five-cocktails-in-hands-joined-in-celebratory-toast.jpg?s=612x612&w=0&k=20&c=QtnWuVeQCwKOfXIISxfkuDhQTe15qnnKOFKgpcH1Vko=', color: 'blue' },
  { name: 'Pantry', slug: 'pantry', image: pastaImage, color: 'yellow' },
  { name: 'Home & care', slug: 'home-care', image: soapImage, color: 'lavender' },
  { name: 'Treats', slug: 'treats', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyMxoQ85TafxBhd1r3EmyR5cyjhrgVkw7U_SEoGwfSj_OJn-cZ-Uvfa2Y&s=10', color: 'pink' },
]
const products = [
  { id: 'strawberries', name: 'Sweet strawberries', category: 'Fresh food', price: 4.5, oldPrice: 5.5, image: 'https://haga-welt.de/cdn/shop/articles/1a46a30e-790b-4fb4-b9e0-788631da4fae.webp?v=1738148286&width=1920', color: 'rose', badge: 'BESTSELLER', featured: true, isNew: false, description: 'Juicy, sun-ripened strawberries picked at their sweetest. A little bowl of sunshine for breakfast, dessert, or a well-deserved snack.' },
  { id: 'avocado', name: 'Ready-to-eat avocados', category: 'Fresh food', price: 2.8, oldPrice: 3.5, image: 'https://theblackfarmer.com/cdn/shop/files/avocado_fa81c21f-0dfa-4e38-96fd-3999842237b9.png?v=1756824313', color: 'mint', badge: 'SAVE 20%', featured: false, isNew: true, description: 'Creamy, perfectly ripe avocados that are ready for toast, salads, and your favorite guacamole.' },
  { id: 'yogurt', name: 'Greek yogurt', category: 'Fresh food', price: 4.2, oldPrice: null, image: 'https://olabennutrition.com/cdn/shop/articles/Greek_Yogurt.png?v=1788677699&width=1200', color: 'cream', badge: '', featured: false, isNew: false, description: 'Thick, creamy Greek yogurt made with simple ingredients. Add fruit, granola, or honey.' },
  { id: 'yogurt', name: 'Greek yogurt', category: 'Fresh food', price: 4.2, oldPrice: null, image: 'https://olabennutrition.com/cdn/shop/articles/Greek_Yogurt.png?v=1788677699&width=1200', color: 'cream', badge: '', featured: false, isNew: false, description: 'Thick, creamy Greek yogurt made with simple ingredients. Add fruit, granola, or honey.' },
  { id: 'yogurt', name: 'Greek yogurt', category: 'Fresh food', price: 4.2, oldPrice: null, image: 'https://olabennutrition.com/cdn/shop/articles/Greek_Yogurt.png?v=1788677699&width=1200', color: 'cream', badge: '', featured: false, isNew: false, description: 'Thick, creamy Greek yogurt made with simple ingredients. Add fruit, granola, or honey.' },

  { id: 'oat-milk', name: 'Oat milk, original', category: 'Drinks', price: 3.2, oldPrice: null, image: 'https://malkorganics.com/cdn/shop/files/Oat_Original_02-1.png?v=1747855412&width=2160', color: 'cream', badge: 'PLANT BASED', featured: true, isNew: true, description: 'A creamy, feel-good oat drink made for your morning coffee, cereal, and everything in between.' },
  { id: 'sparkling-water', name: 'Berry sparkling water', category: 'Drinks', price: 2.4, oldPrice: null, image: berriesImage, color: 'blue', badge: 'NEW', featured: false, isNew: true, description: 'Light bubbles, real berry flavor, and absolutely nothing you don’t need.' },
  { id: 'sparkling-water', name: 'Berry sparkling water', category: 'Drinks', price: 2.4, oldPrice: null, image: berriesImage, color: 'blue', badge: 'NEW', featured: false, isNew: true, description: 'Light bubbles, real berry flavor, and absolutely nothing you don’t need.' },
  { id: 'sparkling-water', name: 'Berry sparkling water', category: 'Drinks', price: 2.4, oldPrice: null, image: berriesImage, color: 'blue', badge: 'NEW', featured: false, isNew: true, description: 'Light bubbles, real berry flavor, and absolutely nothing you don’t need.' },
  { id: 'sparkling-water', name: 'Berry sparkling water', category: 'Drinks', price: 2.4, oldPrice: null, image: berriesImage, color: 'blue', badge: 'NEW', featured: false, isNew: true, description: 'Light bubbles, real berry flavor, and absolutely nothing you don’t need.' },

 
  { id: 'croissant', name: 'Butter croissants', category: 'Bakery', price: 5.0, oldPrice: null, image: 'https://images.ricardocuisine.com/services/recipes/croissant1.jpg', color: 'peach', badge: 'BAKED TODAY', featured: true, isNew: false, description: 'Golden, flaky layers with real butter. Baked fresh every morning and ready to make your day.' },
  { id: 'cookies', name: 'Strawberry cookies', category: 'Bakery', price: 5.8, oldPrice: null, image: cookiesImage, color: 'peach', badge: 'SMALL BATCH', featured: false, isNew: true, description: 'Soft-baked cookies with little pieces of strawberry and a whole lot of joy.' },
  { id: 'cookies', name: 'Strawberry cookies', category: 'Bakery', price: 5.8, oldPrice: null, image: cookiesImage, color: 'peach', badge: 'SMALL BATCH', featured: false, isNew: true, description: 'Soft-baked cookies with little pieces of strawberry and a whole lot of joy.' },
  { id: 'cookies', name: 'Strawberry cookies', category: 'Bakery', price: 5.8, oldPrice: null, image: cookiesImage, color: 'peach', badge: 'SMALL BATCH', featured: false, isNew: true, description: 'Soft-baked cookies with little pieces of strawberry and a whole lot of joy.' },
  { id: 'cookies', name: 'Strawberry cookies', category: 'Bakery', price: 5.8, oldPrice: null, image: cookiesImage, color: 'peach', badge: 'SMALL BATCH', featured: false, isNew: true, description: 'Soft-baked cookies with little pieces of strawberry and a whole lot of joy.' },

  { id: 'pasta', name: 'Sunday tomato pasta', category: 'Pantry', price: 6.4, oldPrice: null, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7ok9ZKgSPupPesSk0Ch5OdHRgLpsW4NdMOhturuXBjw&s=10', color: 'yellow', badge: 'CUSTOMER LOVE', featured: true, isNew: true, description: 'A cozy pantry staple with slow-cooked tomato goodness. Just add pasta and a little parmesan.' },
  { id: 'honey', name: 'Wildflower honey', category: 'Pantry', price: 8.5, oldPrice: null, image: honeyImage, color: 'yellow', badge: 'LOCAL PICK', featured: false, isNew: false, description: 'Golden local honey from happy bees. Lovely in tea, on toast, or straight from the spoon.' },
  { id: 'honey', name: 'Wildflower honey', category: 'Pantry', price: 8.5, oldPrice: null, image: honeyImage, color: 'yellow', badge: 'LOCAL PICK', featured: false, isNew: false, description: 'Golden local honey from happy bees. Lovely in tea, on toast, or straight from the spoon.' },
  { id: 'honey', name: 'Wildflower honey', category: 'Pantry', price: 8.5, oldPrice: null, image: honeyImage, color: 'yellow', badge: 'LOCAL PICK', featured: false, isNew: false, description: 'Golden local honey from happy bees. Lovely in tea, on toast, or straight from the spoon.' },
  { id: 'honey', name: 'Wildflower honey', category: 'Pantry', price: 8.5, oldPrice: null, image: honeyImage, color: 'yellow', badge: 'LOCAL PICK', featured: false, isNew: false, description: 'Golden local honey from happy bees. Lovely in tea, on toast, or straight from the spoon.' },
  
  { id: 'tulips', name: 'Pink tulip bunch', category: 'Home & care', price: 12.0, oldPrice: null, image: tulipsImage, color: 'lavender', badge: 'JUST ARRIVED', featured: false, isNew: true, description: 'A cheerful bunch of fresh pink tulips, lovingly wrapped and ready to brighten someone’s day.' },
  { id: 'soap', name: 'Rose hand soap', category: 'Home & care', price: 7.0, oldPrice: null, image: soapImage, color: 'pink', badge: 'FEEL-GOOD', featured: false, isNew: true, description: 'A gentle everyday hand soap with a soft rose scent and a little extra love for your sink.' },
  { id: 'soap', name: 'Rose hand soap', category: 'Home & care', price: 7.0, oldPrice: null, image: soapImage, color: 'pink', badge: 'FEEL-GOOD', featured: false, isNew: true, description: 'A gentle everyday hand soap with a soft rose scent and a little extra love for your sink.' },
  { id: 'soap', name: 'Rose hand soap', category: 'Home & care', price: 7.0, oldPrice: null, image: soapImage, color: 'pink', badge: 'FEEL-GOOD', featured: false, isNew: true, description: 'A gentle everyday hand soap with a soft rose scent and a little extra love for your sink.' },
  { id: 'soap', name: 'Rose hand soap', category: 'Home & care', price: 7.0, oldPrice: null, image: soapImage, color: 'pink', badge: 'FEEL-GOOD', featured: false, isNew: true, description: 'A gentle everyday hand soap with a soft rose scent and a little extra love for your sink.' },

  { id: 'chocolate', name: 'Milk chocolate bar', category: 'Treats', price: 3.6, oldPrice: null, image: chocolateImage, color: 'chocolate', badge: '', featured: true, isNew: false, description: 'Smooth, velvety chocolate for sharing—or keeping all to yourself. We won’t tell.' },
  { id: 'chocolate', name: 'Milk chocolate bar', category: 'Treats', price: 3.6, oldPrice: null, image: chocolateImage, color: 'chocolate', badge: '', featured: true, isNew: false, description: 'Smooth, velvety chocolate for sharing—or keeping all to yourself. We won’t tell.' },
  { id: 'chocolate', name: 'Milk chocolate bar', category: 'Treats', price: 3.6, oldPrice: null, image: chocolateImage, color: 'chocolate', badge: '', featured: true, isNew: false, description: 'Smooth, velvety chocolate for sharing—or keeping all to yourself. We won’t tell.' },
  { id: 'chocolate', name: 'Milk chocolate bar', category: 'Treats', price: 3.6, oldPrice: null, image: chocolateImage, color: 'chocolate', badge: '', featured: true, isNew: false, description: 'Smooth, velvety chocolate for sharing—or keeping all to yourself. We won’t tell.' },
  { id: 'chocolate', name: 'Milk chocolate bar', category: 'Treats', price: 3.6, oldPrice: null, image: chocolateImage, color: 'chocolate', badge: '', featured: true, isNew: false, description: 'Smooth, velvety chocolate for sharing—or keeping all to yourself. We won’t tell.' },

]

const pageName = computed(() => route.name)
const pageTitle = computed(() => ({
  products: 'A little bit of everything',
  featured: 'The feel-good favorites',
  'new-arrivals': 'Fresh off the shelves',
  search: 'Find your feel-good',
  about: 'A little store with a lot of heart',
  contact: 'We’re all ears',
  profile: 'Your happy place',
  register: 'Join the neighborhood',
  'not-found': 'Oops, wrong aisle!',
}[pageName.value] || 'Good things, right around the corner'))
const visibleProducts = computed(() => {
  if (pageName.value === 'featured') return products.filter((product) => product.featured)
  if (pageName.value === 'new-arrivals') return products.filter((product) => product.isNew)
  if (pageName.value === 'category') {
    const category = categories.find((item) => item.slug === route.params.slug)
    return products.filter((product) => product.category === category?.name)
  }
  if (pageName.value === 'search') {
    const query = String(route.query.q || '').trim().toLowerCase()
    return products.filter((product) => `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query))
  }
  return products
})
const currentProduct = computed(() => products.find((product) => product.id === route.params.id))
const categoryTitle = computed(() => categories.find((item) => item.slug === route.params.slug)?.name || 'Category')

function search() {
  const query = searchText.value.trim()
  router.push({ name: 'search', query: query ? { q: query } : {} })
}

function addToCart(product) {
  cartCount.value += 1
  notice.value = `${product.name} added to your basket`
  window.setTimeout(() => { notice.value = '' }, 2400)
}

function registerAccount() {
  if (registrationPassword.value !== registrationConfirmation.value) {
    notice.value = 'Those passwords do not match. Please try again.'
    return
  }

  notice.value = 'Your demo account is ready. Welcome to the neighborhood!'
  registrationPassword.value = ''
  registrationConfirmation.value = ''
}
</script>

<template>
  <div class="store-shell">
    <div class="announcement">A little treat from us: free delivery on orders over $35 <span>♡</span></div>
    <header class="site-header">
      <div class="header-main">
        <RouterLink class="brand" to="/" aria-label="Pinky Promise home">
          <span class="brand-mark">p<span>♥</span></span>
          <span class="brand-name">pinky<span>promise</span><small>GOOD THINGS, GOOD FEELINGS</small></span>
        </RouterLink>
        <form class="search-form" role="search" @submit.prevent="search">
          <span aria-hidden="true">⌕</span>
          <input v-model="searchText" aria-label="Search products" placeholder="What are you looking for?" />
          <button type="submit">Search</button>
        </form>
        <div class="header-actions">
          <RouterLink to="/profile" class="icon-link"><span>♙</span><small>Account</small></RouterLink>
          <button class="icon-link basket-button" @click="notice = cartCount ? `You have ${cartCount} lovely item${cartCount === 1 ? '' : 's'} in your basket` : 'Your basket is waiting for something lovely'">
            <span>♡<b v-if="cartCount" class="cart-count">{{ cartCount }}</b></span><small>Basket</small>
          </button>
        </div>
      </div>
      <nav class="main-nav" aria-label="Main navigation">
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/products">Shop all</RouterLink>
        <RouterLink to="/categories/fresh-food">Fresh food</RouterLink>
        <RouterLink to="/featured">Favorites</RouterLink>
        <RouterLink to="/new-arrivals">New arrivals <span class="nav-new">NEW</span></RouterLink>
        <RouterLink to="/about">Our story</RouterLink>
        <RouterLink to="/contact">Contact</RouterLink>
      </nav>
    </header>

    <main>
      <template v-if="pageName === 'home'">
        <section class="hero">
          <div class="hero-copy">
            <div class="eyebrow"><span>✿</span> YOUR NEIGHBORHOOD HAPPY PLACE</div>
            <h1>Good things.<br /><em>Good feelings.</em></h1>
            <p>Your everyday little joys, all in one lovely place. Fresh finds, pantry favorites, and thoughtful things for home.</p>
            <RouterLink class="button button-dark" to="/products">Come on in <span>↗</span></RouterLink>
            <div class="hero-note"><span class="note-stars">★★★★★</span> 4.9/5 from our lovely customers</div>
          </div>
          <div class="hero-art">
            <div class="hero-sun"></div>
            <div class="hero-sticker">A LITTLE<br />JOY IN<br />EVERY BAG <span>♡</span></div>
            <div class="hero-bag"><div class="bag-handles"></div><span class="bag-flower">✿</span><span class="bag-brand">pinky<br />promise</span></div>
            <img class="float-item float-strawberry" :src="products[0].image" alt="" />
            <img class="float-item float-orange" :src="products[5].image" alt="" />
            <img class="float-item float-flower" :src="products[2].image" alt="" />
            <span class="float-item float-heart" aria-hidden="true">♡</span>
            <div class="hero-caption">Little things, big smiles.</div>
          </div>
        </section>

        <section class="benefits" aria-label="Our promises">
          <div><span>✿</span><p><b>Picked with love</b><small>Good things, always</small></p></div>
          <div><span>⌂</span><p><b>From our neighborhood</b><small>Supporting local makers</small></p></div>
          <div><span>♡</span><p><b>At your doorstep</b><small>Free delivery over $35</small></p></div>
          <div><span>☼</span><p><b>Feel-good guarantee</b><small>Smiles or we’ll make it right</small></p></div>
        </section>

        <section class="section-block category-section">
          <div class="section-heading"><div><div class="eyebrow">A LITTLE SOMETHING FOR EVERYONE</div><h2>Wander our <em>aisles</em></h2></div><RouterLink class="text-link" to="/products">Shop everything <span>→</span></RouterLink></div>
          <div class="category-grid">
            <RouterLink v-for="category in categories" :key="category.slug" :to="`/categories/${category.slug}`" class="category-card">
              <img class="category-photo" :src="category.image" alt="" loading="lazy" /><b>{{ category.name }}</b><span class="category-arrow">↗</span>
            </RouterLink>
          </div>
        </section>

        <section class="section-block featured-section">
          <div class="section-heading"><div><div class="eyebrow">THE ONES YOU LOVE MOST</div><h2>Neighborhood <em>favorites</em></h2></div><RouterLink class="text-link" to="/featured">Meet the favorites <span>→</span></RouterLink></div>
          <div class="product-grid">
            <MartProductCard v-for="product in products.filter((item) => item.featured).slice(0, 4)" :key="product.id" :product="product" @add="addToCart" />
          </div>
        </section>
        <section class="join-banner"><span class="join-heart">♡</span><div><div class="eyebrow">A LITTLE LOVE IN YOUR INBOX</div><h2>Good news, good things, <em>good you.</em></h2><p>Sign up for happy updates and 10% off your first order.</p></div><form class="join-form" @submit.prevent="notice = 'You’re on the list! Welcome to the neighborhood.'"><input type="email" placeholder="Your email address" aria-label="Email address" required /><button type="submit">Count me in <span>→</span></button></form></section>
      </template>

      <template v-else-if="pageName === 'product-detail' && currentProduct">
        <div class="breadcrumb"><RouterLink to="/">Home</RouterLink><span>/</span><RouterLink to="/products">Shop</RouterLink><span>/</span><span>{{ currentProduct.name }}</span></div>
        <section class="detail-layout">
          <div class="detail-image" :class="currentProduct.color"><span v-if="currentProduct.badge" class="product-badge">{{ currentProduct.badge }}</span><img class="detail-photo" :src="currentProduct.image" :alt="currentProduct.name" /></div>
          <div class="detail-copy"><div class="eyebrow">{{ currentProduct.category }} · PICKED WITH LOVE</div><h1>{{ currentProduct.name }}</h1><div class="rating">★★★★★ <span>(38 lovely reviews)</span></div><div class="detail-price">${{ currentProduct.price.toFixed(2) }} <del v-if="currentProduct.oldPrice">${{ currentProduct.oldPrice.toFixed(2) }}</del></div><p>{{ currentProduct.description }}</p><div class="detail-meta"><span>♡</span> Good things, responsibly sourced</div><button class="button button-dark add-detail" @click="addToCart(currentProduct)">Add to basket <span>♡</span></button><div class="delivery-note">✿ Delivered with care, right to your door.</div></div>
        </section>
        <section class="section-block"><div class="section-heading"><div><div class="eyebrow">YOU MIGHT ALSO LOVE</div><h2>More good <em>things</em></h2></div></div><div class="product-grid"><MartProductCard v-for="product in products.filter((item) => item.id !== currentProduct.id).slice(0, 4)" :key="product.id" :product="product" @add="addToCart" /></div></section>
      </template>

      <template v-else-if="['products', 'featured', 'new-arrivals', 'search', 'category'].includes(pageName)">
        <section class="listing-intro">
          <div class="eyebrow">{{ pageName === 'search' ? 'A GOOD PLACE TO START' : 'PICKED WITH A LITTLE EXTRA LOVE' }}</div>
          <h1>{{ pageName === 'category' ? categoryTitle : pageTitle }}</h1>
          <p v-if="pageName === 'search' && route.query.q">We found {{ visibleProducts.length }} lovely {{ visibleProducts.length === 1 ? 'thing' : 'things' }} for “{{ route.query.q }}”.</p>
          <p v-else>Everyday essentials, little luxuries, and a few things you didn’t know you needed.</p>
          <div v-if="pageName === 'category'" class="category-pills"><RouterLink v-for="category in categories" :key="category.slug" :to="`/categories/${category.slug}`" :class="{ active: route.params.slug === category.slug }">{{ category.name }}</RouterLink></div>
        </section>
        <section class="section-block listing-section">
          <div class="listing-topline"><span>{{ visibleProducts.length }} lovely finds</span><RouterLink to="/products">Shop all products →</RouterLink></div>
          <div v-if="visibleProducts.length" class="product-grid"><MartProductCard v-for="product in visibleProducts" :key="product.id" :product="product" @add="addToCart" /></div>
          <div v-else class="empty-state"><span class="empty-mark" aria-hidden="true">+</span><h2>No goodies just yet</h2><p>Try a different search or have a little browse.</p><RouterLink class="button button-dark" to="/products">See all the good things</RouterLink></div>
        </section>
      </template>

      <template v-else-if="pageName === 'about'">
        <section class="story-hero"><div class="eyebrow">A NEIGHBORHOOD STORE, WITH HEART</div><h1>{{ pageTitle }}</h1><p>We believe the little things are the big things. A favorite snack, a fresh bunch of flowers, a neighbor who knows your name.</p></section>
        <section class="story-content"><div class="story-illustration"><img :src="products[5].image" alt="Fresh flowers at Pinky Promise Market" loading="lazy" /><span>♡</span></div><div><div class="eyebrow">HELLO, NEIGHBOR</div><h2>More than a store.<br /><em>A feeling.</em></h2><p>Pinky Promise started with one simple idea: everyday shopping should feel a little more special. So we brought together the things we love—from local makers, thoughtful growers, and the people around the corner.</p><p>We’re here for your Tuesday-night pasta, your just-because flowers, and everything in between. Come as you are. Leave a little happier.</p><RouterLink class="button button-dark" to="/products">Find your new favorite <span>↗</span></RouterLink></div></section>
      </template>

      <template v-else-if="pageName === 'contact'">
        <section class="listing-intro contact-intro"><div class="eyebrow">SAY HELLO, WE’RE NICE</div><h1>{{ pageTitle }}</h1><p>A question, a kind word, or a really good snack recommendation? We’re listening.</p></section>
        <section class="contact-layout"><div class="contact-card"><div class="eyebrow">HERE FOR YOU</div><h2>Let’s have a <em>little chat.</em></h2><p>Our friendly team is around Monday to Saturday, 9am–6pm.</p><a href="mailto:hello@pinky-promise.example">✉ &nbsp; hello@pinky-promise.example</a><span>♡ &nbsp; (555) 010-2020</span><div class="contact-doodle">✿</div></div><form class="contact-form" @submit.prevent="notice = 'Thanks for your note! We’ll be in touch soon.'"><label>Your name<input required placeholder="What should we call you?" /></label><label>Your email<input required type="email" placeholder="you@example.com" /></label><label>Your message<textarea required rows="4" placeholder="Tell us what’s on your mind..."></textarea></label><button class="button button-dark" type="submit">Send a little note <span>→</span></button></form></section>
      </template>

      <template v-else-if="pageName === 'profile'">
        <section class="listing-intro"><div class="eyebrow">YOUR LITTLE CORNER</div><h1>{{ pageTitle }}</h1><p>Sign in to keep all your favorite things in one happy place.</p></section>
        <form class="profile-card" @submit.prevent="notice = 'Lovely! Sign-in is a demo for now. Thanks for stopping by.'"><span class="profile-heart">♡</span><h2>Welcome back, neighbor</h2><p>Your favorite things are right where you left them.</p><label>Email address<input type="email" placeholder="you@example.com" required /></label><label>Password<input type="password" placeholder="At least 8 characters" required minlength="8" /></label><button class="button button-dark" type="submit">Sign in <span>→</span></button><small>New around here? <RouterLink to="/register">Create an account</RouterLink></small></form>
      </template>

      <template v-else>
        <section v-if="pageName === 'register'" class="registration-section">
          <div class="eyebrow">A LITTLE MORE PINKY PROMISE</div>
          <h1>{{ pageTitle }}</h1>
          <p>Make an account to keep your favorite finds close and make checkout a little easier.</p>
          <form class="profile-card registration-card" @submit.prevent="registerAccount">
            <span class="profile-heart" aria-hidden="true">♡</span>
            <h2>Create your account</h2>
            <p>It only takes a moment to get started.</p>
            <label>Your name<input autocomplete="name" placeholder="What should we call you?" required /></label>
            <label>Email address<input type="email" autocomplete="email" placeholder="you@example.com" required /></label>
            <label>Password<input v-model="registrationPassword" type="password" autocomplete="new-password" placeholder="At least 8 characters" required minlength="8" /></label>
            <label>Confirm password<input v-model="registrationConfirmation" type="password" autocomplete="new-password" placeholder="Type your password again" required minlength="8" /></label>
            <button class="button button-dark" type="submit">Create account <span>→</span></button>
            <small>Already have an account? <RouterLink to="/profile">Sign in</RouterLink></small>
          </form>
        </section>
        <section v-else class="not-found"><span class="not-found-icon" aria-hidden="true">404</span><div class="eyebrow">WELL, THIS IS A LITTLE AWKWARD</div><h1>{{ pageTitle }}</h1><p>We couldn’t find that page. Maybe it wandered off to another aisle?</p><RouterLink class="button button-dark" to="/">Take me home <span>↗</span></RouterLink><div class="not-found-links"><RouterLink to="/products">Shop all</RouterLink><RouterLink to="/categories/fresh-food">Fresh food</RouterLink><RouterLink to="/contact">Ask us for help</RouterLink></div></section>
      </template>
    </main>

    <footer class="site-footer">
      <div class="footer-main"><div class="footer-brand"><RouterLink class="brand" to="/"><span class="brand-mark">p<span>♥</span></span><span class="brand-name">pinky<span>promise</span><small>GOOD THINGS, GOOD FEELINGS</small></span></RouterLink><p>Your neighborhood’s happy place.<br />Come on in, we saved you a spot.</p><span class="footer-social">◎ &nbsp; ♡ &nbsp; ✉</span></div><div class="footer-column"><b>Come on in</b><RouterLink to="/products">Shop all</RouterLink><RouterLink to="/featured">Our favorites</RouterLink><RouterLink to="/new-arrivals">New arrivals</RouterLink><RouterLink to="/categories/fresh-food">Fresh food</RouterLink></div><div class="footer-column"><b>Get to know us</b><RouterLink to="/about">Our story</RouterLink><RouterLink to="/contact">Say hello</RouterLink><RouterLink to="/profile">Your account</RouterLink><RouterLink to="/register">Create account</RouterLink></div><div class="footer-note"><span>♡</span><p>Small moments.<br /><em>Big happy.</em></p><small>Made with love, for lovely people.</small></div></div>
      <div class="footer-bottom"><span>© 2025 Pinky Promise Market</span><span>Made for your everyday little joys <b>♥</b></span><span>Privacy &nbsp; · &nbsp; Terms</span></div>
    </footer>
    <Transition><div v-if="notice" class="toast" role="status"><span>♡</span>{{ notice }}<button aria-label="Dismiss notification" @click="notice = ''">×</button></div></Transition>
  </div>
</template>
