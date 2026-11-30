/**
 * Privacy policy (/privacy). DRAFT, written Nov 2026 from what this site actually does (the contact
 * form and its storage, the bot check, analytics and its consent banner, the careers links) — not
 * from Figma, and not yet approved by the founders or reviewed by a lawyer. Every statement here
 * describes real behaviour in the code; if that behaviour changes, change this page with it.
 *
 * A paragraph is a string; a list is an array of strings. `{email}` in a paragraph is replaced by
 * the (obfuscated) contact address.
 */
export const PRIVACY = {
  title: "Privacy Policy",
  updated: "30 November 2026",
  intro:
    "This page explains what information the HumanX website collects, why we collect it, who helps us process it, and the choices you have. We have kept it short and specific to what this site does.",
  sections: [
    {
      heading: "Who we are",
      body: [
        "HumanX is the trading name of Human Experience Pvt. Ltd., a CX design and technology studio based in Mumbai, India. We operate this website, www.humanx.io, and are responsible for the information collected through it.",
      ],
    },
    {
      heading: "Information you give us",
      body: [
        "When you send us a message through the contact form, we collect what you enter:",
        ["Your full name", "Your email address", "Your phone number, if you choose to add it", "Your company or website", "The budget range you select", "Your message"],
        "We use this to read and reply to your enquiry, and to continue the conversation if we work together. We do not use it for marketing lists, and we do not sell it.",
      ],
    },
    {
      heading: "Information collected automatically",
      body: [
        "When the contact form is submitted, we also record the date and time, and the country the request came from. Your IP address is used briefly to limit repeated submissions and to check the request is not automated; it is not saved with your enquiry.",
        "The form is protected by Cloudflare Turnstile, which checks that a submission comes from a person. To do this, Cloudflare receives your IP address and technical details about your browser.",
        "Our hosting provider keeps standard server logs, such as IP address, browser type and the pages requested, to run the site and keep it secure.",
      ],
    },
    {
      heading: "Cookies and analytics",
      body: [
        "We use Google Analytics to understand how the site is used: which pages are visited, roughly where visitors are, and what kind of device they use. Google Analytics sets cookies to tell one visit from another. We see this information in aggregate and do not use it to identify you.",
        "If you visit from the European Union, the European Economic Area, the United Kingdom or Switzerland, analytics stays switched off until you choose Accept on the cookie notice. If you choose Decline, no analytics cookies are set. Your choice is remembered in your browser so we do not ask again.",
        "Elsewhere, analytics runs when you open the site. You can block it at any time through your browser's cookie settings or Google's Analytics opt-out add-on.",
        "We do not use advertising cookies or share data with advertising networks.",
      ],
    },
    {
      heading: "Applying for a role",
      body: [
        "Open roles on our Careers page link to application forms hosted by our recruitment software provider, Recruit CRM. What you submit there is collected through that service and used only to assess your application.",
      ],
    },
    {
      heading: "Who helps us process information",
      body: [
        "We share information only with the service providers that run this website for us, and only as far as they need it to do that:",
        [
          "Vercel, which hosts the website",
          "Supabase, which stores contact enquiries",
          "Our email service providers, which deliver enquiry notifications to our team",
          "Cloudflare, which provides the bot check on the contact form",
          "Google, which provides Analytics",
          "Recruit CRM, which receives job applications",
        ],
        "Some of these providers process information on servers outside India. We may also disclose information where the law requires it.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        "We keep contact enquiries for as long as we need them to respond and to manage our relationship with you, and delete them when you ask us to. Analytics data is kept according to the retention period set in Google Analytics.",
      ],
    },
    {
      heading: "Your choices and rights",
      body: [
        "You can ask us for a copy of the information we hold about you, ask us to correct or delete it, or withdraw consent you have given. Depending on where you live, laws such as India's Digital Personal Data Protection Act and the GDPR give you further rights, including the right to complain to your data protection authority.",
        "To make a request, write to us at {email}. We will reply within 30 days.",
      ],
    },
    {
      heading: "Changes to this policy",
      body: ["If we change how the site handles information, we will update this page and the date at the top."],
    },
    {
      heading: "Contact",
      body: ["Questions about this policy or your information can be sent to {email}, or by post to Human Experience Pvt. Ltd., 201, Chintamani Avenue, near Virwani Industrial Estate, Vishveshwar Nagar, Goregaon East, Mumbai, Maharashtra 400063, India."],
    },
  ],
} as const;
