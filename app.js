'use strict';

const ITERATIONS = 310000;
const SALT_LENGTH = 16;
const IV_LENGTH = 12;
const VERSION = 1;

const byId = (id) => document.getElementById(id);
const statusBox = byId('status');

function setStatus(message, type = '') {
  statusBox.textContent = message;
  statusBox.className = type ? `status ${type}` : 'status';
}

function bytesToBinary(bytes) {
  return Array.from(bytes, (byte) => byte.toString(2).padStart(8, '0')).join('');
}

function binaryToBytes(binaryText) {
  const clean = binaryText.replace(/\s+/g, '');
  if (!clean) throw new Error('Paste a binary message first.');
  if (!/^[01]+$/.test(clean)) throw new Error('The input must contain only 0 and 1 (spaces and line breaks are allowed).');
  if (clean.length % 8 !== 0) throw new Error('The number of bits must be a multiple of 8.');
  const bytes = new Uint8Array(clean.length / 8);
  for (let i = 0; i < bytes.length; i++) bytes[i] = Number.parseInt(clean.slice(i * 8, i * 8 + 8), 2);
  return bytes;
}

async function deriveKey(password, salt) {
  const material = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITERATIONS, hash: 'SHA-256' },
    material,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

function requirePassword(value) {
  if (!value) throw new Error('Enter a password first.');
  if (value.length < 8) throw new Error('Use a password with at least 8 characters.');
}

function requireWebCrypto() {
  if (!globalThis.crypto?.subtle || !globalThis.isSecureContext) {
    throw new Error('Web Crypto requires HTTPS or localhost in a supported browser.');
  }
}

async function encryptMessage() {
  const message = byId('plainText').value;
  const password = byId('encryptPassword').value;
  if (!message) throw new Error('Write a message first.');
  requirePassword(password);
  requireWebCrypto();

  const salt = crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
  const key = await deriveKey(password, salt);
  const encrypted = new Uint8Array(await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv, tagLength: 128 },
    key,
    new TextEncoder().encode(message)
  ));

  // Envelope: version || salt || IV || ciphertext (including the GCM authentication tag).
  const payload = new Uint8Array(1 + SALT_LENGTH + IV_LENGTH + encrypted.length);
  payload[0] = VERSION;
  payload.set(salt, 1);
  payload.set(iv, 1 + SALT_LENGTH);
  payload.set(encrypted, 1 + SALT_LENGTH + IV_LENGTH);

  byId('encryptedOutput').value = bytesToBinary(payload);
  byId('copyEncrypted').disabled = false;
  setStatus('Message encrypted. Share the password separately from the binary message.', 'success');
}

async function decryptMessage() {
  const password = byId('decryptPassword').value;
  requirePassword(password);
  requireWebCrypto();

  const payload = binaryToBytes(byId('binaryInput').value);
  if (payload.length < 1 + SALT_LENGTH + IV_LENGTH + 16) throw new Error('This binary message is too short.');
  if (payload[0] !== VERSION) throw new Error('Unsupported message format version.');

  const salt = payload.slice(1, 1 + SALT_LENGTH);
  const iv = payload.slice(1 + SALT_LENGTH, 1 + SALT_LENGTH + IV_LENGTH);
  const ciphertext = payload.slice(1 + SALT_LENGTH + IV_LENGTH);
  const key = await deriveKey(password, salt);

  let plaintext;
  try {
    plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv, tagLength: 128 }, key, ciphertext);
  } catch {
    throw new Error('Could not decrypt. Check the password and make sure the binary data was not changed.');
  }

  try {
    byId('decryptedOutput').value = new TextDecoder('utf-8', { fatal: true }).decode(plaintext);
  } catch {
    throw new Error('Decrypted data is not valid UTF-8 text.');
  }
  byId('copyDecrypted').disabled = false;
  setStatus('Message decrypted successfully.', 'success');
}

async function copyText(sourceId) {
  const value = byId(sourceId).value;
  if (!value) return;
  if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable. Select and copy the text manually.');
  await navigator.clipboard.writeText(value);
  setStatus('Copied to clipboard.', 'success');
}

function bindAction(buttonId, action) {
  byId(buttonId).addEventListener('click', async () => {
    const button = byId(buttonId);
    button.disabled = true;
    setStatus('Working…');
    try {
      await action();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Something went wrong.', 'error');
    } finally {
      button.disabled = false;
    }
  });
}

bindAction('encryptButton', encryptMessage);
bindAction('decryptButton', decryptMessage);
bindAction('copyEncrypted', () => copyText('encryptedOutput'));
bindAction('copyDecrypted', () => copyText('decryptedOutput'));
