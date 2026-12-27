// The words the site's own code writes, in every language the site serves.
//
// Page copy lives in content/*.json. Everything else a visitor reads comes
// from here: a tool's labels, buttons, placeholders, progress and result
// states, error messages and their fixes, aria-labels, the header's and the
// footer's own words. A component never writes a sentence inline.
//
// How a page uses it: the page (a server component) knows its language
// (the resolved locale's code, or siteConfig.language) and passes
// `uiStringsFor(language)` to its "use client" tool as a prop; the tool
// renders `t.someKey`. This module imports nothing, so a client component
// that does import it ships only these strings, never lib/site-config.json.
// A new language is then a data change: add its entry below and its pages
// under /{code}/, and no component changes.
//
// The site's to write and extend: the starter ships it empty.

/** Every string the site's code uses, in the primary language. */
const primary = {
  // toolStart: "Start",
  // toolErrorTooLarge: "This file is over {limit}. Trim it or pick a smaller one.",
} satisfies Record<string, string>;

export type UiStringKey = keyof typeof primary;
export type UiStrings = Record<UiStringKey, string>;

/** Each secondary language, keyed by its locale code ("es", "pt"). Written
 * for that market, not translated word for word: its examples, units and
 * genres are the ones its visitors know. A key left out shows the primary
 * text, which QA reports on that locale's pages. */
const translations: Record<string, Partial<UiStrings>> = {
};

/** The strings of one language, the primary text filling any key it lacks. */
export function uiStringsFor(language: string): UiStrings {
  const code = (language || "").trim().toLowerCase();
  const own = translations[code] ?? translations[code.split("-")[0]] ?? {};
  return { ...primary, ...own } as UiStrings;
}

/** Fill "{name}" slots: formatMessage(t.toolErrorTooLarge, { limit: "50 MB" }). */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (slot, name: string) => (name in values ? String(values[name]) : slot));
}

/** A number as this language writes it (1,234.5 or 1.234,5). */
export function formatNumber(value: number, language: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(language || "en", options).format(value);
}

/** A price in its own currency, as this language writes it (R$ 29,90, 9,99 €). */
export function formatPrice(amount: number, currency: string, language: string): string {
  return new Intl.NumberFormat(language || "en", { style: "currency", currency }).format(amount);
}
export const photoUI={base:'选择第一张自拍',next:'选择重拍照',choose:'先选择一张自拍',start:'分析自拍',compare:'对照两张照片',wait:'正在读取亮度',model:'正在定位双眼',hint:'JPG、PNG 或 WebP，照片只在本机处理。首次分析加载约 15 MB。',bad:'无法读取图片，请重新选择 JPG、PNG 或 WebP。',none:'未检测到人脸',many:'检测到多张人脸',uncertain:'双眼位置不清晰',failed:'定位失败，请重试',load:'模型未能加载，请检查网络后重试',diff:'差值',na:'不可比较',first:'首张',second:'重拍',unit:'百分点',advice:'重拍建议：',bright:'稍微调低曝光，看看亮处能否保留细节。',dark:'面向窗户补光，再拍一张。',tilt:'把手机放平，镜头对准双眼高度。',even:'保持光线不变，只调整一次取景距离。',face:'请单人正对镜头，露出双眼。',clear:'清除照片',sample:'试用示例自拍',undo:'退出示例',labels:['亮度','亮部裁切','暗部裁切','眼线倾斜']}
export const chromeUI={skip:'跳至正文',menu:'菜单',faq:'常见问题',brand:'AI Mog Rating'}
export const innerUI={email:'回复邮箱',message:'留言',send:'发送留言',sending:'正在发送',ok:'留言已保存。',error:'留言未保存，请检查网络后重试。',back:'免费对照自拍',paused:'暂未开放购买',support:'联系站主'}
