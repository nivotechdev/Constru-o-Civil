// AUD-014, revisto na junção da rodada FIX com o U76/U80 (04/12/2026, decisão dos sócios: "manter a distância a pé"):
// as coordenadas da casa podem ir aos serviços de rota (Valhalla/OSRM da FOSSGIS, OSRM público e, com a chave, o
// Google pelo servidor), mas só se a Política de Privacidade disser isso — e só esses, sem nome nem conta.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { PRIVACY } from '../services/legal';

const ROUTING_HOSTS = ['valhalla1.openstreetmap.de', 'routing.openstreetmap.de', 'router.project-osrm.org'];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) return f === '__tests__' ? [] : sourceFiles(p);
    return /\.tsx?$/.test(f) ? [p] : [];
  });
}

describe('serviços de rota declarados (AUD-014)', () => {
  const policy = PRIVACY.sections.flatMap((s) => s.body).join('\n');

  it('the privacy policy names every routing service the app calls', () => {
    for (const needle of ['Valhalla', 'OSRM', 'FOSSGIS', 'project-osrm.org', 'Routes API'])
      expect(policy).toContain(needle);
  });

  it('only the routing module calls a routing service', () => {
    const root = fileURLToPath(new URL('..', import.meta.url));
    const callers = sourceFiles(root)
      .filter((f) => /https:\/\/[a-z0-9.-]*(openstreetmap\.de|project-osrm\.org)/.test(readFileSync(f, 'utf8')))
      .map((f) => f.slice(root.length).replace(/\\/g, '/'));
    expect(callers).toEqual(['services/route.ts']);
  });

  it('the routing module never sends a name, an account or a typed address to the free servers', () => {
    const route = readFileSync(fileURLToPath(new URL('../services/route.ts', import.meta.url)), 'utf8');
    expect(route).not.toMatch(/accountId|\.name\b|\.street\b|email/);
  });

  it('the CSP lists exactly the routing hosts in use', () => {
    const headers = readFileSync(fileURLToPath(new URL('../../public/_headers', import.meta.url)), 'utf8');
    for (const host of ROUTING_HOSTS) expect(headers).toContain(host);
  });
});
