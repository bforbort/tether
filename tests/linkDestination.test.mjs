import assert from 'node:assert/strict'
import test from 'node:test'
import { linkDestination } from '../src/shared/linkDestination.ts'

test('keeps http and https destinations', () => {
  assert.equal(linkDestination('https://example.com/path?q=1'), 'https://example.com/path?q=1')
  assert.equal(linkDestination('http://example.com'), 'http://example.com')
})

test('keeps other hovered schemes so the real target is visible', () => {
  assert.equal(linkDestination('mailto:user@example.com'), 'mailto:user@example.com')
  assert.equal(linkDestination('javascript:alert(1)'), 'javascript:alert(1)')
})

test('clears empty, oversized, and control-character values', () => {
  assert.equal(linkDestination(''), '')
  assert.equal(linkDestination(null), '')
  assert.equal(linkDestination(undefined), '')
  assert.equal(linkDestination(42), '')
  assert.equal(linkDestination('https://example.com/' + 'a'.repeat(4096)), '')
  assert.equal(linkDestination('https://example.com/\nspoof'), '')
  assert.equal(linkDestination('https://example.com/\u0000'), '')
})
