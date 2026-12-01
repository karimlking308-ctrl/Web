export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  h1: string;
  noindex?: boolean;
  schemaType?: 'WebApplication' | 'WebSite' | 'FAQPage' | 'Article';
  faqItems?: Array<{ question: string; answer: string }>;
}

export const SEO_CONFIGS: Record<string, PageSeoConfig> = {
  home: {
    title: 'Tindry - Simple Online File Tools',
    description:
      'Convert, merge and compress files online with Tindry. Simple and fast tools for MP4 to MP3, PDF merging, JPG to PDF, PDF to JPG and image compression.',
    canonicalPath: '/',
    h1: 'Simple file tools that just work.',
    schemaType: 'WebSite',
  },
  'all-tools': {
    title: 'Tindry - Simple Online File Tools',
    description:
      'Convert, merge and compress files online with Tindry. Simple and fast tools for MP4 to MP3, PDF merging, JPG to PDF, PDF to JPG and image compression.',
    canonicalPath: '/',
    h1: 'All File Tools',
    schemaType: 'WebApplication',
  },
  'mp4-to-mp3': {
    title: 'MP4 to MP3 Converter - Free, Extract Audio in Seconds',
    description:
      'Convert MP4 to MP3 free in seconds. Extract audio from any video, no sign up, works on mobile and desktop.',
    canonicalPath: '/mp4-to-mp3',
    h1: 'MP4 to MP3 Converter',
    schemaType: 'WebApplication',
  },
  'webm-to-mp4': {
    title: 'WebM to MP4 Converter - Free, Play Anywhere, No Sign Up',
    description:
      'Convert WebM to MP4 free. Make your video play on any device, instant and no sign up required.',
    canonicalPath: '/webm-to-mp4',
    h1: 'WebM to MP4 Converter',
    schemaType: 'WebApplication',
  },
  'merge-pdf': {
    title: 'Merge PDF Online - Free, Combine PDFs in 1 Click',
    description:
      'Merge PDF files free online. Combine multiple PDFs into one in 1 click, no sign up, 100% private.',
    canonicalPath: '/merge-pdf',
    h1: 'Merge PDF Free Online',
    schemaType: 'WebApplication',
  },
  'jpg-to-pdf': {
    title: 'JPG to PDF Converter - Free, Turn Images to PDF Instantly',
    description:
      'Convert JPG to PDF free instantly. Turn your images into a clean PDF in seconds, no sign up.',
    canonicalPath: '/jpg-to-pdf',
    h1: 'JPG to PDF Converter',
    schemaType: 'WebApplication',
  },
  'pdf-to-jpg': {
    title: 'PDF to PNG Converter - Free, High Quality, No Sign Up',
    description:
      'Convert PDF to PNG free in high quality. Extract pages as images instantly, no sign up needed.',
    canonicalPath: '/pdf-to-jpg',
    h1: 'PDF to JPG Converter',
    schemaType: 'WebApplication',
  },
  'compress-image': {
    title: 'Compress Image - Free, Reduce Size Without Losing Quality',
    description:
      'Compress image free online. Reduce image size without losing quality, works for JPG, PNG, WebP.',
    canonicalPath: '/compress-image',
    h1: 'Compress Image',
    schemaType: 'WebApplication',
  },
  'screen-record': {
    title: 'Screen Record - Directly in Your Browser | Tindry',
    description:
      'Free screen recorder directly in browser. No download needed. 100% private, offline, secure screen recording.',
    canonicalPath: '/screen-record',
    h1: 'Private Screen Recorder',
    schemaType: 'WebApplication',
  },
  faq: {
    title: 'Tindry FAQ - Frequently Asked Questions',
    description:
      "Find answers to common questions about Tindry's online file conversion and compression tools.",
    canonicalPath: '/faq',
    h1: 'Frequently Asked Questions',
    noindex: false,
    schemaType: 'FAQPage',
    faqItems: [
      {
        question: 'Are my files uploaded to any servers?',
        answer:
          'No. Tindry operates 100% in your browser using modern Web APIs, WebAssembly, and local processing. Your files never leave your device.',
      },
      {
        question: 'Is Tindry free to use?',
        answer:
          'Yes. All file processing tools on Tindry are completely free with no registration required.',
      },
      {
        question: 'How do I convert MP4 videos to MP3 audio?',
        answer:
          'Select or drag-and-drop your MP4 video file, choose your preferred bitrate, and click Convert to MP3 to immediately download your audio file.',
      },
      {
        question: 'Can I reorder pages when merging PDFs?',
        answer:
          'Yes. In the Merge PDF tool, you can upload multiple PDF documents, move files up or down to set your preferred order, and combine them into a single PDF.',
      },
      {
        question: 'What image formats can I compress with Tindry?',
        answer:
          'You can compress JPG, JPEG, PNG, and WebP images with adjustable quality sliders and optional resolution limits.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy | Tindry',
    description:
      'Read the Tindry Privacy Policy. Learn how we prioritize user privacy with client-side, zero-upload file operations.',
    canonicalPath: '/privacy',
    h1: 'Privacy Policy',
    noindex: false,
    schemaType: 'WebSite',
  },
  terms: {
    title: 'Terms of Service | Tindry',
    description:
      'Read the Terms of Service for using Tindry online file conversion and compression tools.',
    canonicalPath: '/terms',
    h1: 'Terms of Service',
    noindex: false,
    schemaType: 'WebSite',
  },
  contact: {
    title: 'Contact Tindry',
    description:
      'Get in touch with the Tindry team for questions, feedback, or technical inquiries.',
    canonicalPath: '/contact',
    h1: 'Contact Tindry',
    noindex: false,
    schemaType: 'WebSite',
  },
  blog: {
    title: 'Tindry Blog - Privacy & Offline Tools',
    description:
      'Learn how to work 100% offline without risking your files. Practical guides, architecture breakdowns, and data privacy advice from the founder in Fes, Morocco.',
    canonicalPath: '/blog',
    h1: 'Tindry Blog - Privacy & Offline Tools',
    noindex: false,
    schemaType: 'WebSite',
  },
  about: {
    title: 'About Tindry - Built in Fes, Morocco',
    description:
      'Tindry was built by Abdo from Fes, Morocco. Tools that run 100% in your browser. Zero uploads. Zero tracking. No account. No watermark.',
    canonicalPath: '/about',
    h1: 'About Tindry',
    noindex: false,
    schemaType: 'WebSite',
  },
  'blog/how-to-compress-images-without-uploading': {
    title: 'Compress Images Without Uploading | Private Guide',
    description:
      'Learn how to compress images 100% offline in your browser without uploading to cloud servers. Keep your private photos secure.',
    canonicalPath: '/blog/how-to-compress-images-without-uploading',
    h1: 'How to Compress Images Without Uploading Them to Cloud Servers',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/why-offline-pdf-tools-are-safer': {
    title: 'Why Offline PDF Tools Are Safer | Complete Privacy',
    description:
      'Discover why uploading sensitive PDFs to cloud converters is a security risk and how client-side processing keeps your documents private.',
    canonicalPath: '/blog/why-offline-pdf-tools-are-safer',
    h1: 'Why Offline PDF Tools Are Far Safer Than Traditional Web Converters',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/create-invoices-offline': {
    title: 'Create Invoices Offline & Protect Client Data | Tindry',
    description:
      'Protect confidential client rates and banking details by creating and editing invoices completely offline in your browser without cloud uploads.',
    canonicalPath: '/blog/create-invoices-offline',
    h1: 'How to Create and Convert Invoices Offline to Protect Confidential Client Data',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/convert-mp4-to-mp3-offline-without-uploading': {
    title: 'Convert MP4 Video to MP3 Offline Without Uploading | Tindry',
    description:
      'Extract crystal-clear MP3 audio from MP4 videos 100% offline in your browser. Zero uploads, complete privacy, and fast local WebAssembly conversion.',
    canonicalPath: '/blog/convert-mp4-to-mp3-offline-without-uploading',
    h1: 'How to Convert MP4 Video to MP3 Offline Without Uploading',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/merge-multiple-pdf-files-into-one-offline': {
    title: 'Merge Multiple PDF Files Into One Offline | Tindry',
    description:
      'Combine contracts, bank statements, and multi-page scans into one PDF 100% offline inside your browser without uploading files to external servers.',
    canonicalPath: '/blog/merge-multiple-pdf-files-into-one-offline',
    h1: 'How to Merge Multiple PDF Files Into One Offline',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/convert-jpg-images-to-pdf-offline-official-documents': {
    title: 'Convert JPG Images to PDF Offline for Official Documents | Tindry',
    description:
      'Turn passport scans, ID photos, and receipts into clean official PDF documents 100% offline in your browser with zero server uploads.',
    canonicalPath: '/blog/convert-jpg-images-to-pdf-offline-official-documents',
    h1: 'How to Convert JPG Images to PDF Offline for Official Documents',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/compress-image-without-losing-quality-offline': {
    title: 'Compress an Image Without Losing Quality Offline | Tindry',
    description:
      'Reduce JPG, PNG, and WebP file sizes offline in your browser without losing sharp visual quality or leaking private EXIF metadata.',
    canonicalPath: '/blog/compress-image-without-losing-quality-offline',
    h1: 'How to Compress an Image Without Losing Quality Offline',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/remove-background-from-photo-in-3-seconds-offline': {
    title: 'Remove Background From Any Photo in 3 Seconds Offline | Tindry',
    description:
      'Erase photo backgrounds cleanly in 3 seconds directly in your browser. Zero cloud uploads, transparent PNG downloads, and full privacy.',
    canonicalPath: '/blog/remove-background-from-photo-in-3-seconds-offline',
    h1: 'How to Remove Background From Any Photo in 3 Seconds Offline',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/convert-iphone-heic-photos-to-jpg-offline': {
    title: 'Convert iPhone HEIC Photos to JPG Offline | Tindry',
    description:
      'Convert Apple iPhone HEIC photos to standard JPG directly inside your browser without installing paid codecs or uploading your camera roll.',
    canonicalPath: '/blog/convert-iphone-heic-photos-to-jpg-offline',
    h1: 'How to Convert iPhone HEIC Photos to JPG Offline',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/upscale-blurry-photo-to-hd-quality-offline': {
    title: 'Upscale a Blurry Photo to HD Quality Offline | Tindry',
    description:
      'Enhance and upscale blurry low-resolution photos up to 4x HD locally in your browser without server uploads or subscriptions.',
    canonicalPath: '/blog/upscale-blurry-photo-to-hd-quality-offline',
    h1: 'How to Upscale a Blurry Photo to HD Quality Offline',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/create-qr-code-offline-without-tracking': {
    title: 'Create a QR Code Offline Without Tracking | Tindry',
    description:
      'Generate permanent static QR codes for links, Wi-Fi, and social profiles offline with zero redirect tracking or expiring paywalls.',
    canonicalPath: '/blog/create-qr-code-offline-without-tracking',
    h1: 'How to Create a QR Code Offline Without Tracking',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/extract-colors-from-image-offline-for-logo': {
    title: 'Extract Colors From Any Image Offline for Your Logo | Tindry',
    description:
      'Extract exact HEX color palettes from logos and brand photos 100% offline in your browser without uploading client artwork.',
    canonicalPath: '/blog/extract-colors-from-image-offline-for-logo',
    h1: 'How to Extract Colors From Any Image Offline for Your Logo',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/count-words-and-fix-text-case-offline': {
    title: 'Count Words and Fix Text Case Offline | Tindry',
    description:
      'Count words and characters and convert UPPERCASE, lowercase, and Title Case offline in your browser without pasting sensitive drafts online.',
    canonicalPath: '/blog/count-words-and-fix-text-case-offline',
    h1: 'How to Count Words and Fix Text Case Offline',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/how-to-build-a-professional-cv-for-free-in-5-minutes': {
    title: 'How to Build a Professional CV for Free in 5 Minutes | Tindry',
    description:
      'Build a job-ready CV in 5 minutes for free in your browser. Pick from 6 templates, add a photo or QR code, and download PDF or PNG with no sign-up.',
    canonicalPath: '/blog/how-to-build-a-professional-cv-for-free-in-5-minutes',
    h1: 'How to Build a Professional CV for Free in 5 Minutes',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/how-to-split-pdf-pages-for-free-without-uploading': {
    title: 'How to Split PDF Pages for Free Without Uploading | Tindry',
    description:
      'Extract specific pages or page ranges from any PDF for free directly in your browser. Zero file uploads, no watermarks, and no sign-up required.',
    canonicalPath: '/blog/how-to-split-pdf-pages-for-free-without-uploading',
    h1: 'How to Split PDF Pages for Free Without Uploading',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/how-to-compress-pdf-to-100kb-for-free-online': {
    title: 'How to Compress PDF to 100KB for Free Online | Tindry',
    description:
      'Learn how to shrink heavy PDFs toward strict 100KB portal limits free in your browser using Low, Medium, and High compression with zero uploads.',
    canonicalPath: '/blog/how-to-compress-pdf-to-100kb-for-free-online',
    h1: 'How to Compress PDF to 100KB for Free Online',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/how-to-convert-pdf-to-word-without-losing-formatting': {
    title: 'How to Convert PDF to Word Without Losing Formatting | Tindry',
    description:
      'Convert PDF documents into editable Word (.docx) files privately in your browser, with practical tips for keeping text structure clean and readable.',
    canonicalPath: '/blog/how-to-convert-pdf-to-word-without-losing-formatting',
    h1: 'How to Convert PDF to Word Without Losing Formatting',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/how-to-convert-webm-to-mp4-for-free-online': {
    title: 'How to Convert WebM to MP4 for Free Online | Tindry',
    description:
      'Turn browser WebM recordings into universally playable H.264 MP4 videos free in your browser. No uploads, no watermarks, and no sign-up.',
    canonicalPath: '/blog/how-to-convert-webm-to-mp4-for-free-online',
    h1: 'How to Convert WebM to MP4 for Free Online',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/how-to-convert-pdf-to-jpg-in-high-quality': {
    title: 'How to Convert PDF to JPG in High Quality | Tindry',
    description:
      'Turn PDF pages into crisp, high-resolution JPG images or a single ZIP archive offline in your browser with custom quality and scale settings.',
    canonicalPath: '/blog/how-to-convert-pdf-to-jpg-in-high-quality',
    h1: 'How to Convert PDF to JPG in High Quality',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/how-to-convert-png-to-jpg-in-one-click': {
    title: 'How to Convert PNG to JPG in One Click | Tindry',
    description:
      'Convert large PNG screenshots and graphics into lightweight JPG photos in your browser. Pick white, black, or gray background fill with zero uploads.',
    canonicalPath: '/blog/how-to-convert-png-to-jpg-in-one-click',
    h1: 'How to Convert PNG to JPG in One Click',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/how-to-convert-webp-to-jpg-for-free': {
    title: 'How to Convert WEBP to JPG for Free | Tindry',
    description:
      'Convert downloaded WEBP images into universal JPG or lossless PNG files free in seconds inside your browser. Works on desktop and iPhone.',
    canonicalPath: '/blog/how-to-convert-webp-to-jpg-for-free',
    h1: 'How to Convert WEBP to JPG for Free',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/how-to-resize-images-for-instagram-tiktok-facebook': {
    title: 'How to Resize Images for Instagram, TikTok & Facebook | Tindry',
    description:
      'Resize photos to exact dimensions for Instagram posts, TikTok Reels, Stories, Facebook, and YouTube offline in your browser with smart crop and fit modes.',
    canonicalPath: '/blog/how-to-resize-images-for-instagram-tiktok-facebook',
    h1: 'How to Resize Images for Instagram, TikTok & Facebook',
    noindex: false,
    schemaType: 'Article',
  },
  'blog/how-to-make-a-free-business-card-online-in-2-minutes': {
    title: 'How to Make a Free Business Card Online in 2 Minutes | Tindry',
    description:
      'Create a clean business card in 2 minutes free in your browser. Choose from 4 templates, add your photo or logo, and download as PDF or image.',
    canonicalPath: '/blog/how-to-make-a-free-business-card-online-in-2-minutes',
    h1: 'How to Make a Free Business Card Online in 2 Minutes',
    noindex: false,
    schemaType: 'Article',
  },
  admin: {
    title: 'Admin Settings | Tindry',
    description: 'Administrator SEO settings for Tindry.',
    canonicalPath: '/admin',
    h1: 'Admin Settings',
    noindex: true,
    schemaType: 'WebSite',
  },
  settings: {
    title: 'Admin Settings | Tindry',
    description: 'Administrator SEO settings for Tindry.',
    canonicalPath: '/settings',
    h1: 'Admin Settings',
    noindex: true,
    schemaType: 'WebSite',
  },
};
