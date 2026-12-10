import { describe, expect, test } from 'vitest';
import { neighbours, photoText } from './photo-pages';

const place = (name: string) => ({ name, lat: 0, lng: 0 });

describe('photoText', () => {
  test('a photo with a place is named and captioned with where and when', () => {
    expect(
      photoText({ title: 'Jumping in', created: '2026-05-03', place: place('Seattle, WA') })
    ).toEqual({
      name: 'Jumping in, Seattle, WA',
      alt: 'Jumping in, Seattle, WA',
      caption: 'Jumping in, Seattle, WA, May 3, 2026.',
    });
  });

  test('a photo titled after its city takes the full place name instead of repeating it', () => {
    expect(
      photoText({ title: 'Vancouver', created: '2026-04-15', place: place('Vancouver, BC') }).name
    ).toBe('Vancouver, BC');
  });

  test('a photo without a place keeps its title', () => {
    expect(photoText({ title: 'hi!', created: '2026-09-09' })).toEqual({
      name: 'hi!',
      alt: 'hi!',
      caption: 'hi!, Sep 9, 2026.',
    });
  });
});

describe('neighbours', () => {
  const ids = ['a', 'b', 'c'];
  test('the ones either side', () => {
    expect(neighbours(ids, 'b')).toEqual({ prev: 'a', next: 'c' });
  });
  test('nothing past either end', () => {
    expect(neighbours(ids, 'a')).toEqual({ prev: null, next: 'b' });
    expect(neighbours(ids, 'c')).toEqual({ prev: 'b', next: null });
  });
});
