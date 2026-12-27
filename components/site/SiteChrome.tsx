'use client'
import {Header,Footer} from '@/components/Layout'
import {usePathname} from 'next/navigation'
import {chromeUI as u} from '@/lib/ui-strings'
import type {SiteConfig,Route} from '@/lib/site-config'
export function SiteHeader({config,currentPath}:{config:SiteConfig,route?:Route,currentPath?:string}){
 const pathname=usePathname();const active=currentPath??pathname
 return <><a className="skip" href="#main">{u.skip}</a><Header menuLabel={u.menu} brand={<a className="mark" href="/">{config.brandLogo&&<img src={config.brandLogo} width="40" height="40" alt=""/>}{u.brand}</a>} links={config.nav.map(l=><a key={l.href} href={l.href} aria-current={active===l.href?'page':undefined}>{l.label}</a>)}/></>
}
export function SiteFooter({config}:{config:SiteConfig}){
 return <Footer smallprint={<>© {new Date().getFullYear()} {config.brandName} {config.footerNote}</>}>{config.footerGroups?.map(g=><div className="foot" key={g.title}><strong>{g.title}</strong>{g.links.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</div>)}</Footer>
}
