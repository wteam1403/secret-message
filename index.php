<?php
declare(strict_types=1);
// Cryptography runs entirely in the browser. PHP only serves the UI.
?><!doctype html>
<html lang="en" dir="ltr" data-theme="light">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f5f7fb">
  <meta name="description" content="Encrypt text into a portable binary message and decrypt it with a password.">
  <title>Secret Message</title>
  <link rel="icon" type="image/svg+xml" href="favicon.svg">
  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer></script>
</head>
<body>
  <main class="shell">
    <header class="topbar">
      <a class="brand" href="./" aria-label="Secret Message home">
        <span class="brand-mark" aria-hidden="true">S</span>
        <span>Secret Message</span>
      </a>
      <div class="topbar-actions">
        <span class="privacy"><span class="privacy-dot"></span><span data-i18n="privacy">Browser-side encryption</span></span>
        <button class="utility-button" id="languageToggle" type="button" aria-label="Switch language">فارسی</button>
        <button class="utility-button theme-button" id="themeToggle" type="button" aria-label="Switch theme"><span id="themeIcon" aria-hidden="true">☾</span><span id="themeLabel">Dark</span></button>
      </div>
    </header>

    <section class="intro">
      <p class="eyebrow" data-i18n="eyebrow">PRIVATE BY DESIGN</p>
      <h1 data-i18n-html="headline">Your message, <span>locked.</span></h1>
      <p class="subtitle" data-i18n="subtitle">Turn plain text into a binary string. Only the password can unlock it.</p>
    </section>

    <section class="workspace" aria-label="Encryption tools" data-i18n-aria="workspaceLabel">
      <article class="panel">
        <div class="panel-heading">
          <div>
            <span class="step" data-i18n="encryptStep">01 / ENCRYPT</span>
            <h2 data-i18n="encryptTitle">Lock a message</h2>
          </div>
          <span class="panel-icon" aria-hidden="true">↗</span>
        </div>

        <label for="plainText" data-i18n="yourMessage">Your message</label>
        <textarea id="plainText" rows="5" data-i18n-placeholder="messagePlaceholder" placeholder="Write something private..." spellcheck="false"></textarea>

        <label for="encryptPassword" data-i18n="password">Password</label>
        <input id="encryptPassword" type="password" autocomplete="new-password" data-i18n-placeholder="choosePassword" placeholder="Choose a strong password">

        <button id="encryptButton" class="primary" type="button"><span data-i18n="encryptButton">Encrypt to binary</span> <span aria-hidden="true">→</span></button>

        <div class="result-heading">
          <label for="encryptedOutput" data-i18n="binaryOutput">Binary output</label>
          <button class="copy-button" id="copyEncrypted" type="button" disabled data-i18n="copy">Copy</button>
        </div>
        <textarea id="encryptedOutput" class="output" rows="5" data-i18n-placeholder="encryptedPlaceholder" placeholder="Your encrypted binary will appear here..." readonly spellcheck="false"></textarea>
        <p class="hint" data-i18n="encryptHint">The binary includes the salt and nonce needed for decryption. Keep the password separate.</p>
      </article>

      <article class="panel">
        <div class="panel-heading">
          <div>
            <span class="step" data-i18n="decryptStep">02 / DECRYPT</span>
            <h2 data-i18n="decryptTitle">Unlock a message</h2>
          </div>
          <span class="panel-icon" aria-hidden="true">↙</span>
        </div>

        <label for="binaryInput" data-i18n="binaryMessage">Binary message</label>
        <textarea id="binaryInput" rows="5" data-i18n-placeholder="binaryPlaceholder" placeholder="Paste the 0s and 1s here..." spellcheck="false"></textarea>

        <label for="decryptPassword" data-i18n="password">Password</label>
        <input id="decryptPassword" type="password" autocomplete="current-password" data-i18n-placeholder="enterPassword" placeholder="Enter the original password">

        <button id="decryptButton" class="secondary" type="button"><span data-i18n="decryptButton">Decrypt message</span> <span aria-hidden="true">→</span></button>

        <div class="result-heading">
          <label for="decryptedOutput" data-i18n="originalMessage">Original message</label>
          <button class="copy-button" id="copyDecrypted" type="button" disabled data-i18n="copy">Copy</button>
        </div>
        <textarea id="decryptedOutput" class="output" rows="5" data-i18n-placeholder="decryptedPlaceholder" placeholder="The unlocked message will appear here..." readonly></textarea>
        <p class="hint" data-i18n="decryptHint">Wrong passwords and modified data are rejected automatically.</p>
      </article>
    </section>

    <div id="status" class="status" role="status" aria-live="polite"></div>

    <footer>
      <span>AES-256-GCM · PBKDF2-SHA-256</span>
      <span data-i18n="footerPrivacy">Your password and message stay in this browser.</span>
    </footer>
  </main>
</body>
</html>
