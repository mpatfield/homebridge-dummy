import { Log } from './log.js';

import { strings } from '../i18n/i18n.js';

import { Assertable } from '../model/types.js';

export function assert<A extends Assertable>(log: Log, caller: string, assertable: A, ...keys: (keyof A)[]): boolean {
  let valid = true;
  for (const key of keys) {
    if ((assertable as Record<string, unknown>)[key as string] === undefined) {
      log.error(strings.accessory.missingRequired, caller, `'${key.toString()}'`);
      valid = false;
    }
  }
  return valid;
}

export function isValid(e: Record<string, unknown>, input?: unknown) {
  return input === undefined || Object.values(e).includes(input);
}

export function printableValues(e: Record<string, unknown>): string {
  return Object.entries(e)
    .filter(([key, value]) =>
      !(typeof value === 'string'
        && key !== ''
        && !Number.isNaN(Number(key))),
    )
    .map(([, value]) =>
      typeof value === 'number'
        ? value.toString()
        : `'${value}'`,
    )
    .join(', ');
}