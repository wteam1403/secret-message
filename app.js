'use strict';

const ITERATIONS = 310000;
const SALT_LENGTH = 16;
const IV_LENGTH = 12;
const VERSION = 1;

const translations = {
  en: {
    privacy: 'Browser-side encryption', eyebrow: 'PRIVATE BY DESIGN',
    headline: 'Your message, <span>locked.</span>', subtitle: 'Turn plain text into a binary string. Only the password can unlock it.',
    workspaceLabel: 'Encryption tools', encryptStep: '01 / ENCRYPT', encryptTitle: 'Lock a message',
    yourMessage: 'Your message', messagePlaceholder: 'Write something private...', password: 'Password',
    choosePassword: 'Choose a strong password', encryptButton: 'Encrypt to binary', binaryOutput: 'Binary output',
    copy: 'Copy', encryptedPlaceholder: 'Your encrypted binary will appear here...',
    encryptHint: 'The binary includes the salt and nonce needed for decryption. Keep the password separate.',
    decryptStep: '02 / DECRYPT', decryptTitle: 'Unlock a message', binaryMessage: 'Binary message',
    binaryPlaceholder: 'Paste the 0s and 1s here...', enterPassword: 'Enter the original password',
    decryptButton: 'Decrypt message', originalMessage: 'Original message',
    decryptedPlaceholder: 'The unlocked message will appear here...',
    decryptHint: 'Wrong passwords and modified data are rejected automatically.',
    footerPrivacy: 'Your password and message stay in this browser.', dark: 'Dark', light: 'Light',
    writeMessage: 'Write a message first.', enterPasswordError: 'Enter a password first.',
    passwordLength: 'Use a password with at least 8 characters.',
    secureContext: 'Web Crypto requires HTTPS or localhost in a supported browser.',
    pasteBinary: 'Paste a binary message first.',
    binaryOnly: 'The input must contain only 0 and 1 (spaces and line breaks are allowed).',
    bitLength: 'The number of bits must be a multiple of 8.',
    tooShort: 'This binary message is too short.', unsupported: 'Unsupported message format version.',
    decryptFailed: 'Could not decrypt. Check the password and make sure the binary data was not changed.',
    invalidUtf8: 'Decrypted data is not valid UTF-8 text.',
    encrypted: 'Message encrypted. Share the password separately from the binary message.',
    decrypted: 'Message decrypted successfully.', copied: 'Copied to clipboard.',
    clipboard: 'Clipboard access is unavailable. Select and copy the text manually.',
    failed: 'Something went wrong.', working: 'Working…'
  },
  fa: {
    privacy: 'رمزنگاری در مرورگر', eyebrow: 'حریم خصوصی، از ابتدا',
    headline: 'پیامت را <span>قفل کن.</span>', subtitle: 'متن ساده را به رشته‌ای باینری تبدیل کن؛ فقط با رمز عبور می‌توان آن را باز کرد.',
    workspaceLabel: 'ابزارهای رمزنگاری', encryptStep: '۰۱ / رمزنگاری', encryptTitle: 'قفل کردن پیام',
    yourMessage: 'متن پیام', messagePlaceholder: 'پیام خصوصی‌ات را اینجا بنویس...', password: 'رمز عبور',
    choosePassword: 'یک رمز عبور قوی انتخاب کن', encryptButton: 'تبدیل به باینری', binaryOutput: 'خروجی باینری',
    copy: 'کپی', encryptedPlaceholder: 'رشته باینری رمزنگاری‌شده اینجا نمایش داده می‌شود...',
    encryptHint: 'داده‌ی باینری، salt و nonce لازم برای رمزگشایی را هم در خود دارد. رمز عبور را جداگانه بفرست.',
    decryptStep: '۰۲ / رمزگشایی', decryptTitle: 'باز کردن پیام', binaryMessage: 'پیام باینری',
    binaryPlaceholder: 'رشته‌ی صفر و یک را اینجا وارد کن...', enterPassword: 'رمز عبور اصلی را وارد کن',
    decryptButton: 'رمزگشایی پیام', originalMessage: 'پیام اصلی',
    decryptedPlaceholder: 'پیام رمزگشایی‌شده اینجا نمایش داده می‌شود...',
    decryptHint: 'رمز اشتباه یا داده‌ی دست‌کاری‌شده به‌صورت خودکار رد می‌شود.',
    footerPrivacy: 'رمز عبور و پیام تو در همین مرورگر باقی می‌مانند.', dark: 'تیره', light: 'روشن',
    writeMessage: 'اول یک پیام بنویس.', enterPasswordError: 'اول رمز عبور را وارد کن.',
    passwordLength: 'رمز عبور باید حداقل ۸ نویسه داشته باشد.',
    secureContext: 'Web Crypto در مرورگر پشتیبانی‌شده و روی HTTPS یا localhost لازم است.',
    pasteBinary: 'اول پیام باینری را وارد کن.',
    binaryOnly: 'ورودی فقط باید شامل صفر و یک باشد (فاصله و خط جدید مجاز است).',
    bitLength: 'تعداد بیت‌ها باید مضربی از ۸ باشد.',
    tooShort: 'پیام باینری بیش از حد کوتاه است.', unsupported: 'نسخه‌ی قالب پیام پشتیبانی نمی‌شود.',
    decryptFailed: 'رمزگشایی انجام نشد. رمز عبور را بررسی کن و مطمئن شو داده‌ی باینری تغییر نکرده است.',
    invalidUtf8: 'داده‌ی رمزگشایی‌شده متن UTF-8 معتبر نیست.',
    encrypted: 'پیام رمزنگاری شد. رمز عبور را جدا از پیام باینری ارسال کن.',
    decrypted: 'پیام با موفقیت رمزگشایی شد.', copied: 'در کلیپ‌بورد کپی شد.',
    clipboard: 'دسترسی به کلیپ‌بورد ممکن نیست. متن را انتخاب و دستی کپی کن.',
    failed: 'مشکلی پیش آمد.', working: 'در حال انجام…'
  }
};

let currentLanguage = 'en';
let currentTheme = 'light';
const byId = (id) => document.getElementById(id);
const statusBox = byId('status');
const t = (key) => translations[currentLanguage][key] || translations.en[key] || key;

function setStatus(message, type = '') {
  statusBox.textContent = message;
  statusBox.className = type ? `status ${type}` : 'status';
}

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((element) => {
    element.innerHTML = t(element.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((element) => {
    element.setAttribute('aria-label', t(element.dataset.i18nAria));
  });
  byId('languageToggle').textContent = language === 'en' ? 'فارسی' : 'English';
  byId('languageToggle').setAttribute('aria-label', language === 'en' ? 'تغییر زبان به فارسی' : 'Switch language to English');
  document.title = language === 'fa' ? 'پیام محرمانه' : 'Secret Message';
  if (statusBox.dataset.statusKey) setStatus(t(statusBox.dataset.statusKey), statusBox.dataset.statusType || '');
}

function applyTheme(theme) {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#111827' : '#f5f7fb';
  byId('themeIcon').textContent = theme === 'dark' ? '☀' : '☾';
  byId('themeLabel').textContent = t(theme === 'dark' ? 'light' : 'dark');
  byId('themeToggle').setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
}

byId('languageToggle').addEventListener('click', () => {
  const next = currentLanguage === 'en' ? 'fa' : 'en';
  localStorage.setItem('secret-message-language', next);
  applyLanguage(next);
  applyTheme(currentTheme);
});
byId('themeToggle').addEventListener('click', () => {
  const next = currentTheme === 'light' ? 'dark' : 'light';
  localStorage.setItem('secret-message-theme', next);
  applyTheme(next);
});

function bytesToBinary(bytes) {
  return Array.from(bytes, (byte) => byte.toString(2).padStart(8, '0')).join('');
}

function binaryToBytes(binaryText) {
  const clean = binaryText.replace(/\\s+/g, '');
  if (!clean) throw new Error(t('pasteBinary'));
  if (!/^[01]+$/.test(clean)) throw new Error(t('binaryOnly'));
  if (clean.length % 8 !== 0) throw new Error(t('bitLength'));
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
  if (!value) throw new Error(t('enterPasswordError'));
  if (value.length < 8) throw new Error(t('passwordLength'));
}

function requireWebCrypto() {
  if (!globalThis.crypto?.subtle || !globalThis.isSecureContext) {
    throw new Error(t('secureContext'));
  }
}

async function encryptMessage() {
  const message = byId('plainText').value;
  const password = byId('encryptPassword').value;
  if (!message) throw new Error(t('writeMessage'));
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

  const payload = new Uint8Array(1 + SALT_LENGTH + IV_LENGTH + encrypted.length);
  payload[0] = VERSION;
  payload.set(salt, 1);
  payload.set(iv, 1 + SALT_LENGTH);
  payload.set(encrypted, 1 + SALT_LENGTH + IV_LENGTH);

  byId('encryptedOutput').value = bytesToBinary(payload);
  byId('copyEncrypted').disabled = false;
  statusBox.dataset.statusKey = 'encrypted';
  statusBox.dataset.statusType = 'success';
  setStatus(t('encrypted'), 'success');
}

async function decryptMessage() {
  const password = byId('decryptPassword').value;
  requirePassword(password);
  requireWebCrypto();

  const payload = binaryToBytes(byId('binaryInput').value);
  if (payload.length < 1 + SALT_LENGTH + IV_LENGTH + 16) throw new Error(t('tooShort'));
  if (payload[0] !== VERSION) throw new Error(t('unsupported'));

  const salt = payload.slice(1, 1 + SALT_LENGTH);
  const iv = payload.slice(1 + SALT_LENGTH, 1 + SALT_LENGTH + IV_LENGTH);
  const ciphertext = payload.slice(1 + SALT_LENGTH + IV_LENGTH);
  const key = await deriveKey(password, salt);

  let plaintext;
  try {
    plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv, tagLength: 128 }, key, ciphertext);
  } catch {
    throw new Error(t('decryptFailed'));
  }

  try {
    byId('decryptedOutput').value = new TextDecoder('utf-8', { fatal: true }).decode(plaintext);
  } catch {
    throw new Error(t('invalidUtf8'));
  }
  byId('copyDecrypted').disabled = false;
  statusBox.dataset.statusKey = 'decrypted';
  statusBox.dataset.statusType = 'success';
  setStatus(t('decrypted'), 'success');
}

async function copyText(sourceId) {
  const value = byId(sourceId).value;
  if (!value) return;
  if (!navigator.clipboard?.writeText) throw new Error(t('clipboard'));
  await navigator.clipboard.writeText(value);
  statusBox.dataset.statusKey = 'copied';
  statusBox.dataset.statusType = 'success';
  setStatus(t('copied'), 'success');
}

function bindAction(buttonId, action) {
  byId(buttonId).addEventListener('click', async () => {
    const button = byId(buttonId);
    button.disabled = true;
    delete statusBox.dataset.statusKey;
    delete statusBox.dataset.statusType;
    setStatus(t('working'));
    try {
      await action();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t('failed'), 'error');
    } finally {
      button.disabled = false;
    }
  });
}

const savedLanguage = localStorage.getItem('secret-message-language');
const savedTheme = localStorage.getItem('secret-message-theme');
applyLanguage(savedLanguage === 'fa' ? 'fa' : 'en');
applyTheme(savedTheme === 'dark' ? 'dark' : 'light');

bindAction('encryptButton', encryptMessage);
bindAction('decryptButton', decryptMessage);
bindAction('copyEncrypted', () => copyText('encryptedOutput'));
bindAction('copyDecrypted', () => copyText('decryptedOutput'));
