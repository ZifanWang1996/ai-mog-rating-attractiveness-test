import type {NativeRouteProps} from './registry'
import {SiteHeader,SiteFooter} from '../site/SiteChrome'
import {Container,HeroTool,Section,Faq,inline} from '../Layout'
import {photoUI,chromeUI} from '@/lib/ui-strings'
import Photo from './Photo'
export default function Home({config,route,content}:NativeRouteProps){return <><SiteHeader config={config} route={route}/><main id="main"><HeroTool title={content.h1} intro={content.heroText}><Photo u={photoUI}/></HeroTool>{content.sections.map((s,i)=><Section key={s.id} title={s.title} id={s.anchorId ?? s.id} band={i%2===0}><p>{inline(s.body)}</p>{s.steps&&<ol>{s.steps.map(it=><li key={it.title}><h3>{it.title}</h3><p>{inline(it.body)}</p></li>)}</ol>}{s.items?.map(it=><div key={it.title}><h3>{it.title}</h3><p>{inline(it.body)}</p></div>)}</Section>)}<Section title={chromeUI.faq}><Faq items={content.faq??[]}/><a href="#tool">{photoUI.start}</a></Section><Container><p>Last updated <time dateTime={route.lastModified}>{route.lastModified}</time></p></Container></main><SiteFooter config={config}/></>}
