# GoldRate World — Live Dashboard

Ek dark, premium finance-dashboard style website jo **live** gold & silver
rates, live currency exchange, world clocks, aur ek real-time recording
price graph dikhati hai. Koi API key ya signup nahi chahiye.

## Live data kahan se aati hai

| Cheez | Source | Key chahiye? |
|---|---|---|
| Gold (XAU) & Silver (XAG) spot price, USD me | [gold-api.com](https://gold-api.com) | Nahi |
| Currency exchange rates (160+ currencies) | [open.er-api.com](https://www.exchangerate-api.com/docs/free) | Nahi |

Yeh dono calls humare apne server routes (`app/api/metals`, `app/api/fx`)
se hoti hain — browser directly external API ko nahi chhuta, isliye CORS ki
koi tension nahi.

**Important limitation (no-signup wala trade-off):**
In dono free APIs me se koi bhi years purani "all-time" historical chart
data free/no-key nahi deta. Isliye Price Trend graph **session-recording**
tarike se kaam karta hai — jaise hi koi visitor site kholta hai, real live
price har ~1 minute me record hoti hai aur browser me save hoti hai. Jitna
zyada time site chalti rahegi, chart utna hi bharta jayega — yeh fake/dummy
data nahi hai, sach me record hone wali price hai, bas "aaj se pehle" ka
data nahi hai.

Agar future me aapko sach me 1-year/5-year jaisa historical chart chahiye,
to `gold-api.com` pe free signup karke (10 requests/hour free tier) unka
`/history` endpoint use kar sakte hain — abhi ke liye zaroorat nahi hai.

## Setup (apne computer par)

```bash
npm install
npm run dev
```

Browser me kholo: http://localhost:3000

## Live website banane ke liye (Vercel — free, bina coding ke)

1. https://vercel.com par jao aur GitHub se free account bana lo.
2. Is project ko GitHub par ek naya repository bana ke upload karo
   (GitHub website par "Add file → Upload files" se bhi ho jayega, drag &
   drop se).
3. Vercel dashboard me **"Add New → Project"** click karo, apna GitHub
   repo select karo.
4. Framework "Next.js" khud detect ho jayega — kuch change karne ki
   zaroorat nahi. **"Deploy"** dabao.
5. 1-2 minute me aapko ek live URL mil jayega jaise
   `goldrate-world.vercel.app` — yeh permanent live link hai, jo bhi khole
   usko live rates dikhengi.

Koi terminal command, coding, ya server setup nahi karna padega — sab
Vercel khud kar deta hai.

## Folder structure

```
goldrate-world/
├── app/
│   ├── api/
│   │   ├── metals/route.js   # server route → gold-api.com se live price
│   │   └── fx/route.js       # server route → open.er-api.com se live FX
│   ├── layout.js
│   ├── page.js                # dashboard jo sab jodta hai
│   └── globals.css
├── components/
│   ├── Navbar.js               # logo + live status pill
│   ├── TickerTape.js           # scrolling live rates strip
│   ├── RateCard.js             # Gold/Silver card, unit switch, sparkline
│   ├── CountrySelector.js      # country dropdown
│   ├── WorldClocks.js          # live local time per country
│   ├── CurrencyConverter.js    # koi bhi 2 currency, live rate se convert
│   └── PriceChart.js           # session ka real recorded price graph
├── hooks/
│   ├── useLiveMarketData.js    # har 60s me /api/metals + /api/fx poll karta hai
│   └── usePriceHistory.js      # live prices ko browser me record karta hai
├── data/
│   └── countries.js            # sirf country/timezone/currency list (static)
├── tailwind.config.js
└── package.json
```

## Design tokens
- `ink` — charcoal/near-black background
- `gold` / `silver` — accent colors
- `success` / `danger` — up/down movement
- Fonts: Fraunces (big numbers), Inter (UI), JetBrains Mono (ticker/data)

## Notes
- Fully responsive — mobile par single column, desktop par grid.
- Agar live API thodi der ke liye down ho ya rate-limit ho jaye, dashboard
  purana (last known) data dikhata rehta hai aur "Retrying…" status
  Navbar me dikhta hai.
- Currency rates roughly daily update hoti hain (yeh free API ki limit
  hai); gold/silver price har ~30 second me refresh hoti hai.
