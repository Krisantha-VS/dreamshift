// Where a web address in plain text ends, for every finder of links in running text: mail (mailview.ts linkify), the
// calendar's meeting links (inboxcalendar.ts urlsIn), the terminal (termlinks.ts), the chat's link list (panellinks.ts
// URL_RE, also iPhone and Android ChatLinks), invite links (joinpaste.ts), Slack replies (slackview.ts) and the
// messenger channels (server/channels.ts asideUrls). Each keeps its own ASCII rules (quotes, brackets, Markdown marks);
// the punctuation of other scripts is this one list, so a new script is added here once.

/** Punctuation that ends an address with no space after it, as Chinese, Japanese and other scripts write it: Chinese and
 *  Japanese full-width signs, brackets and quotes (，。；：！？、【】（）「」『』《》〈〉“”‘’), guillemets (« » ‹ ›),
 *  Amharic (U+1361 to U+1368), Arabic and Urdu (، ؛ ؟ and the Urdu full stop U+06D4) and Hindi (the dandas U+0964,
 *  U+0965). For a regex character class, as written: `[^\s${URL_STOP}]`. */
export const URL_STOP = String.raw`，。；：！？、【】（）「」『』《》〈〉“”‘’«»‹›\u1361-\u1368\u060c\u061b\u061f\u06d4\u0964\u0965`;
