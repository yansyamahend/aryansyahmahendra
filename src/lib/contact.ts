import { publicDir } from 'astro:config/server';
import { statSync } from 'node:fs';
import { profile } from '../profile';
import { sitePath } from './paths';

function profileUrl(value: string, host: string, pathPattern: RegExp) {
  const url = URL.parse(value.trim());

  if (
    url?.protocol === 'https:' &&
    url.hostname.replace(/^www\./, '') === host &&
    !url.username && !url.password && !url.port &&
    pathPattern.test(url.pathname)
  ) {
    return url.href;
  }
}

function emailUrl(value: string) {
  const match = /^([a-z\d._+\-]+)@([a-z\d-]+(?:\.[a-z\d-]+)+)$/i.exec(value.trim());
  if (match && !/^(example\.(com|net|org)|.*\.(example|invalid|localhost|test))$/i.test(match[2])) {
    return `mailto:${match[0]}`;
  }
}

export function getCvHref() {
  const { cv } = profile.contact;
  if (/^[\w.-]+\.pdf$/i.test(cv) && statSync(new URL(cv, publicDir), { throwIfNoEntry: false })?.isFile()) {
    return sitePath(cv);
  }
}

export function getContactLinks() {
  const { github, linkedin, instagram, email } = profile.contact;
  const links = [
    { kind: 'github', label: 'GitHub', href: profileUrl(github, 'github.com', /^\/[\da-z-]+\/?$/i) },
    { kind: 'linkedin', label: 'LinkedIn', href: profileUrl(linkedin, 'linkedin.com', /^\/in\/[^/]+\/?$/i) },
    { kind: 'instagram', label: 'Instagram', href: profileUrl(instagram, 'instagram.com', /^\/[\da-z_.]+\/?$/i) },
    { kind: 'email', label: 'Email', href: emailUrl(email) },
  ] as const;

  return links.filter((link): link is (typeof links)[number] & { href: string } => Boolean(link.href));
}
