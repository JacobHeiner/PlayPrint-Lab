import { session } from './runtime.js';
import { startApplication } from '../application.js';
import { render } from '../ui/shell.js';
import { navigation } from '../state/navigation.js';
import type { Account } from './firebase-types.js';
export const authState = { mode: 'lab', pending: false };
export let auth: any = null;
export let api: any = null;
export let user: Account | null = null;
export let started = false;
export let scope: string | null = 'user-aurora';
export function sessionSet(_value: boolean) {}
export async function start(_u: Account | null) { if(started)return;started=true;session.uid='user-aurora';session.guest=true;session.defaultName='Aurora Kim';startApplication();navigation.page='home';render(); }
export function guest() { void start(null); }
export function gate(title: string) { const d=document.createElement('dialog');d.className='v61dialog';d.innerHTML=`<h3>${title}</h3><p>Account actions are simulated in PlayPrint Lab.</p><button data-close>Continue browsing</button>`;document.body.append(d);d.addEventListener('click',e=>{if((e.target as HTMLElement).closest('[data-close]'))d.close();});d.addEventListener('close',()=>d.remove());d.showModal(); }
export function initializeAuthState() { authState.mode='lab';authState.pending=false; }
export async function connectFirebaseAuth() { await start(null); }
