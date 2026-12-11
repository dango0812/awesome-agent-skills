# Structured data examples

Complete JSON-LD blocks to adapt for the common page types: home page graph, blog post, product with shipping and returns, product variants, software, event, video with key moments, author profile, forum and Q&A pages, job posting, course list, and the retired FAQ and how-to types for other consumers.

Keywords: json-ld examples, schema examples, schema template, organization json-ld, blogposting example, product json-ld, productgroup example, softwareapplication example, event json-ld, videoobject clip, profilepage example, qapage example, jobposting example, 스키마 예시, JSON-LD 예제, 구조화 데이터 예시, 상품 스키마 예시, 스키마 템플릿

## Before you paste

Every value below is a sample. Replace each with a verified fact from the page or the owner, and delete any property you cannot confirm rather than shipping a sample. Each block parses as JSON (checked with `JSON.parse`). Run the Rich Results Test for Google features and the Schema Markup Validator for vocabulary after editing. Property rules are in [structured-data-types.md](structured-data-types.md); placement and `@id` rules in [structured-data-implementation.md](structured-data-implementation.md).

## Home page: organization and website

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://example.com/#organization",
      "name": "Example Co",
      "legalName": "Example Co Ltd",
      "url": "https://example.com/",
      "logo": "https://example.com/images/logo-512.png",
      "description": "Example Co makes scheduling software for clinics.",
      "foundingDate": "2016",
      "sameAs": [
        "https://www.linkedin.com/company/example-co",
        "https://x.com/exampleco",
        "https://www.wikidata.org/wiki/Q00000000"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+82-2-0000-0000",
        "contactType": "customer service",
        "availableLanguage": ["en", "ko"]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      "url": "https://example.com/",
      "name": "Example Co",
      "alternateName": "Example",
      "publisher": { "@id": "https://example.com/#organization" }
    }
  ]
}
```

## Blog post with author and breadcrumbs

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://example.com/blog/reduce-no-shows/#article",
      "mainEntityOfPage": "https://example.com/blog/reduce-no-shows/",
      "headline": "How clinics cut no-shows with reminder timing",
      "description": "What three months of reminder data showed about the best time to send.",
      "image": [
        "https://example.com/images/no-shows-16x9.jpg",
        "https://example.com/images/no-shows-4x3.jpg",
        "https://example.com/images/no-shows-1x1.jpg"
      ],
      "datePublished": "2026-03-14T09:00:00+09:00",
      "dateModified": "2026-05-02T10:30:00+09:00",
      "author": { "@id": "https://example.com/authors/jane-kim/#person" },
      "publisher": { "@id": "https://example.com/#organization" }
    },
    {
      "@type": "Person",
      "@id": "https://example.com/authors/jane-kim/#person",
      "name": "Jane Kim",
      "url": "https://example.com/authors/jane-kim/",
      "jobTitle": "Head of Clinical Operations",
      "sameAs": ["https://www.linkedin.com/in/example-jane-kim"]
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://example.com/blog/reduce-no-shows/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://example.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://example.com/blog/" },
        { "@type": "ListItem", "position": 3, "name": "How clinics cut no-shows" }
      ]
    }
  ]
}
```

## Product page with shipping and returns

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "@id": "https://shop.example.com/products/trail-runner-2/#product",
  "name": "Trail Runner 2 running shoe",
  "image": [
    "https://shop.example.com/images/trail-runner-2-side.jpg",
    "https://shop.example.com/images/trail-runner-2-top.jpg"
  ],
  "description": "Lightweight trail shoe with a 6 mm drop and a recycled mesh upper.",
  "sku": "TR2-BLK-270",
  "gtin13": "0000000000000",
  "brand": { "@type": "Brand", "name": "Example Outdoor" },
  "offers": {
    "@type": "Offer",
    "url": "https://shop.example.com/products/trail-runner-2",
    "price": "129.00",
    "priceCurrency": "USD",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition",
    "shippingDetails": {
      "@type": "OfferShippingDetails",
      "shippingRate": { "@type": "MonetaryAmount", "value": "0", "currency": "USD" },
      "shippingDestination": { "@type": "DefinedRegion", "addressCountry": "US" },
      "deliveryTime": {
        "@type": "ShippingDeliveryTime",
        "handlingTime": { "@type": "QuantitativeValue", "minValue": 0, "maxValue": 1, "unitCode": "DAY" },
        "transitTime": { "@type": "QuantitativeValue", "minValue": 2, "maxValue": 5, "unitCode": "DAY" }
      }
    },
    "hasMerchantReturnPolicy": {
      "@type": "MerchantReturnPolicy",
      "applicableCountry": "US",
      "returnPolicyCountry": "US",
      "returnPolicyCategory": "https://schema.org/MerchantReturnFiniteReturnWindow",
      "merchantReturnDays": 30,
      "returnMethod": "https://schema.org/ReturnByMail",
      "returnFees": "https://schema.org/FreeReturn"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.6",
    "reviewCount": "212"
  }
}
```

Keep `aggregateRating` only when the page shows those real reviews. Shipping and returns can instead be set once at organization level or in Search Console.

## Product with variants

```json
{
  "@context": "https://schema.org",
  "@type": "ProductGroup",
  "name": "Trail Runner 2",
  "productGroupID": "TR2",
  "brand": { "@type": "Brand", "name": "Example Outdoor" },
  "variesBy": ["https://schema.org/size", "https://schema.org/color"],
  "hasVariant": [
    {
      "@type": "Product",
      "sku": "TR2-BLK-270",
      "name": "Trail Runner 2, black, 270 mm",
      "size": "270",
      "color": "Black",
      "image": "https://shop.example.com/images/tr2-black.jpg",
      "offers": {
        "@type": "Offer",
        "url": "https://shop.example.com/products/trail-runner-2?variant=blk-270",
        "price": "129.00",
        "priceCurrency": "USD",
        "availability": "https://schema.org/InStock"
      }
    },
    {
      "@type": "Product",
      "sku": "TR2-BLU-270",
      "name": "Trail Runner 2, blue, 270 mm",
      "size": "270",
      "color": "Blue",
      "image": "https://shop.example.com/images/tr2-blue.jpg",
      "offers": {
        "@type": "Offer",
        "url": "https://shop.example.com/products/trail-runner-2?variant=blu-270",
        "price": "129.00",
        "priceCurrency": "USD",
        "availability": "https://schema.org/OutOfStock"
      }
    }
  ]
}
```

## Software product

```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Example Scheduler",
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web, iOS, Android",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.7", "ratingCount": "1380" }
}
```

Without a real visible rating or review, the software result cannot show; the markup is still valid.

## Event

```json
{
  "@context": "https://schema.org",
  "@type": "Event",
  "name": "Clinic Operations Meetup Seoul",
  "startDate": "2026-11-20T19:00:00+09:00",
  "endDate": "2026-11-20T21:00:00+09:00",
  "eventStatus": "https://schema.org/EventScheduled",
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "location": {
    "@type": "Place",
    "name": "Example Hall",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1 Example-ro",
      "addressLocality": "Seoul",
      "postalCode": "00000",
      "addressCountry": "KR"
    }
  },
  "image": "https://example.com/images/meetup.jpg",
  "description": "Two talks and open questions on reducing no-shows.",
  "offers": {
    "@type": "Offer",
    "url": "https://example.com/events/meetup-seoul",
    "price": "0",
    "priceCurrency": "KRW",
    "availability": "https://schema.org/InStock",
    "validFrom": "2026-10-01T09:00:00+09:00"
  },
  "organizer": { "@type": "Organization", "name": "Example Co", "url": "https://example.com/" }
}
```

Online-only events earn no event result in Google now; `VirtualLocation` stays valid vocabulary for other consumers.

## Video with key moments

```json
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": "Setting reminder timing in five minutes",
  "description": "A walkthrough of the reminder settings screen.",
  "thumbnailUrl": "https://example.com/images/video-thumb.jpg",
  "uploadDate": "2026-04-02T08:00:00+09:00",
  "duration": "PT5M12S",
  "contentUrl": "https://example.com/media/reminders.mp4",
  "embedUrl": "https://example.com/embed/reminders",
  "hasPart": [
    { "@type": "Clip", "name": "Open settings", "startOffset": 0, "endOffset": 45, "url": "https://example.com/videos/reminders?t=0" },
    { "@type": "Clip", "name": "Choose timing", "startOffset": 45, "endOffset": 190, "url": "https://example.com/videos/reminders?t=45" }
  ]
}
```

Add `Clip` timestamps only when they match the real video.

## Author profile page

```json
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "dateModified": "2026-05-02T10:30:00+09:00",
  "mainEntity": {
    "@type": "Person",
    "@id": "https://example.com/authors/jane-kim/#person",
    "name": "Jane Kim",
    "jobTitle": "Head of Clinical Operations",
    "image": "https://example.com/images/jane-kim.jpg",
    "worksFor": { "@id": "https://example.com/#organization" },
    "sameAs": ["https://www.linkedin.com/in/example-jane-kim"]
  }
}
```

## Forum thread and question page

```json
{
  "@context": "https://schema.org",
  "@type": "DiscussionForumPosting",
  "headline": "Best reminder time for dental clinics?",
  "text": "We send reminders 24 hours before. Has anyone tried two hours?",
  "url": "https://community.example.com/t/reminder-time/123",
  "datePublished": "2026-02-10T13:05:00+09:00",
  "author": { "@type": "Person", "name": "minji_p", "url": "https://community.example.com/u/minji_p" },
  "comment": [
    {
      "@type": "Comment",
      "text": "Two hours cut our no-shows, but 24 hours still helps people reschedule.",
      "datePublished": "2026-02-10T15:40:00+09:00",
      "author": { "@type": "Person", "name": "drlee", "url": "https://community.example.com/u/drlee" }
    }
  ]
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "QAPage",
  "mainEntity": {
    "@type": "Question",
    "name": "Can I send reminders by text and email at once?",
    "text": "Our patients use both. Can one reminder go to both channels?",
    "answerCount": 2,
    "datePublished": "2026-01-08T10:00:00+09:00",
    "author": { "@type": "Person", "name": "clinic_ops" },
    "acceptedAnswer": {
      "@type": "Answer",
      "text": "Yes. Turn on both channels under Settings, Reminders.",
      "upvoteCount": 14,
      "url": "https://community.example.com/q/42#answer-1",
      "author": { "@type": "Person", "name": "support_team" }
    },
    "suggestedAnswer": {
      "@type": "Answer",
      "text": "You can also stagger them, email first then text.",
      "upvoteCount": 3,
      "url": "https://community.example.com/q/42#answer-2",
      "author": { "@type": "Person", "name": "hyun" }
    }
  }
}
```

`QAPage` is for one question with answers from users, not for a site-written questions list.

## Job posting

```json
{
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": "Customer Success Manager",
  "description": "<p>Help clinics set up and get value from Example Scheduler.</p>",
  "datePosted": "2026-05-01",
  "validThrough": "2026-06-30T23:59:59+09:00",
  "employmentType": "FULL_TIME",
  "hiringOrganization": { "@type": "Organization", "name": "Example Co", "sameAs": "https://example.com/", "logo": "https://example.com/images/logo-512.png" },
  "jobLocation": {
    "@type": "Place",
    "address": { "@type": "PostalAddress", "addressLocality": "Seoul", "addressCountry": "KR" }
  },
  "baseSalary": {
    "@type": "MonetaryAmount",
    "currency": "KRW",
    "value": { "@type": "QuantitativeValue", "minValue": 50000000, "maxValue": 65000000, "unitText": "YEAR" }
  },
  "directApply": true
}
```

## Course list

```json
{
  "@context": "https://schema.org",
  "@type": "ItemList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "item": { "@type": "Course", "url": "https://example.com/courses/basics", "name": "Scheduling basics", "description": "Set up services, staff and hours.", "provider": { "@type": "Organization", "name": "Example Co", "sameAs": "https://example.com/" } } },
    { "@type": "ListItem", "position": 2, "item": { "@type": "Course", "url": "https://example.com/courses/reminders", "name": "Reminders that work", "description": "Timing, channels and wording.", "provider": { "@type": "Organization", "name": "Example Co", "sameAs": "https://example.com/" } } },
    { "@type": "ListItem", "position": 3, "item": { "@type": "Course", "url": "https://example.com/courses/reports", "name": "Reading your reports", "description": "No-show, utilisation and revenue reports.", "provider": { "@type": "Organization", "name": "Example Co", "sameAs": "https://example.com/" } } }
  ]
}
```

## FAQ and how-to, for other consumers only

Neither earns a Google result now. Use them only when another consumer needs them and the questions or steps are visible on the page.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is there a free plan?",
      "acceptedAnswer": { "@type": "Answer", "text": "Yes. The free plan covers one staff calendar and 100 reminders a month." }
    }
  ]
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "Set up appointment reminders",
  "totalTime": "PT10M",
  "step": [
    { "@type": "HowToStep", "name": "Open settings", "text": "Go to Settings, then Reminders." },
    { "@type": "HowToStep", "name": "Pick channels", "text": "Turn on text, email or both." },
    { "@type": "HowToStep", "name": "Set timing", "text": "Choose when the reminder goes out and save." }
  ]
}
```

Local business blocks, including multi-location and service-area patterns, are in [local-seo.md](local-seo.md). A server-rendered Next.js example is in [structured-data-implementation.md](structured-data-implementation.md).

## Related

- [structured-data-types.md](structured-data-types.md) shares "required properties". Why each property is there.
- [structured-data-implementation.md](structured-data-implementation.md) shares "@graph". How to place and link these blocks.
- [structured-data.md](structured-data.md) shares "rich results". Which features are live and how to validate.
- [comparison-and-alternative-pages.md](comparison-and-alternative-pages.md) shares "itemlist". Markup for comparison pages.
- [local-seo.md](local-seo.md) shares "localbusiness". Local business examples.
