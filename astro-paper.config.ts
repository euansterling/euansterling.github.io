import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://euansterling.github.io/",
    title: "Euan Ster. Lee",
    description: "세상을 벗어난 마음으로(出世之心) 세상에 얽매인 일을 하라(入世之事).",
    author: "Euan Sterling Lee",
    profile: "https://github.com/euansterling/",
    ogImage: "og.jpg",
    lang: "ko",
    timezone: "Asia/Seoul",
    dir: "auto",
    googleVerification: "6Bddak700Y_1-Pea9MicteoDVremcaCvyuD8BT7e-qE",
  },
  posts: {
    perPage: 10,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: true,
      url: "https://github.com/euansterling/euansterling.github.io/edit/main/",
    },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/euansterling" },
    { name: "x", url: "https://x.com/euansterlinglee" },
    { name: "mail", url: "mailto:euan.sterling.lee@gmail.com" },
  ],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});