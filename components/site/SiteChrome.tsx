import {Header,Footer} from '@/components/Layout'
import {AccountArea} from '@/components/AccountArea'
import {chromeUI as u} from '@/lib/ui-strings'
import type {SiteConfig,Route} from '@/lib/site-config'
export function SiteHeader({config,route}:{config:SiteConfig,route:Route}){
 return <><a className="skip" href="#main">{u.skip}</a><Header menuLabel={u.menu} brand={<a className="mark" href="/">{config.brandLogo&&<img src={config.brandLogo} width="40" height="40" alt=""/>}{u.brand}</a>} links={config.nav.map(l=><a key={l.href} href={l.href} aria-current={route.path===l.href?'page':undefined}>{l.label}</a>)} actions={<AccountArea/>}/></>
}
export function SiteFooter({config}:{config:SiteConfig}){
 return <Footer smallprint={<>© {new Date().getFullYear()} {config.brandName} {config.footerNote}</>}>{config.footerGroups?.map(g=><div className="foot" key={g.title}><strong>{g.title}</strong>{g.links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</div>)}</Footer>
}
