import Document from './Document'
import type {NativeRouteProps} from './registry'
import {innerUI} from '@/lib/ui-strings'
import Form from './Form'
export default function Contact(p:NativeRouteProps){return <Document {...p}><Form u={innerUI}/></Document>}
