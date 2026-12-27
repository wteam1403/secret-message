<?php
declare(strict_types=1);
// The cryptography runs entirely in the browser. This PHP file only serves the UI.
?><!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#f5f7fb">
  <meta name="description" content="Encrypt text into a portable binary message and decrypt it with a password.">
  <title>Secret Message</title>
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
      <span class="privacy"><span class="privacy-dot"></span> Browser-side encryption</span>
    </header>

    <section class="intro">
      <p class="eyebrow">PRIVATE BY DESIGN</p>
      <h1>Your message, <span>locked.</span></h1>
      <p class="subtitle">Turn plain text into a binary string. Only the password can unlock it.</p>
    </section>

    <section class="workspace" aria-label="Encryption tools">
      <article class="panel">
        <div class="panel-heading">
          <div>
            <span class="step">01 / ENCRYPT</span>
            <h2>Lock a message</h2>
          </div>
          <span class="panel-icon" aria-hidden="true">↗</span>
        </div>

        <label for="plainText">Your message</label>
        <textarea id="plainText" rows="5" placeholder="Write something private..." spellcheck="false"></textarea>

        <label for="encryptPassword">Password</label>
        <input id="encryptPassword" type="password" autocomplete="new-password" placeholder="Choose a strong password">

        <button id="encryptButton" class="primary" type="button">Encrypt to binary <span aria-hidden="true">→</span></button>

        <div class="result-heading">
          <label for="encryptedOutput">Binary output</label>
          <button class="copy-button" id="copyEncrypted" type="button" disabled>Copy</button>
        </div>
        <textarea id="encryptedOutput" class="output" rows="5" placeholder="Your encrypted binary will appear here..." readonly spellcheck="false"></textarea>
        <p class="hint">The binary includes the salt and nonce needed for decryption. Keep the password separate.</p>
      </article>

      <article class="panel">
        <div class="panel-heading">
          <div>
            <span class="step">02 / DECRYPT</span>
            <h2>Unlock a message</h2>
          </div>
          <span class="panel-icon" aria-hidden="true">↙</span>
        </div>

        <label for="binaryInput">Binary message</label>
        <textarea id="binaryInput" rows="5" placeholder="Paste the 0s and 1s here..." spellcheck="false"></textarea>

        <label for="decryptPassword">Password</label>
        <input id="decryptPassword" type="password" autocomplete="current-password" placeholder="Enter the original password">

        <button id="decryptButton" class="secondary" type="button">Decrypt message <span aria-hidden="true">→</span></button>

        <div class="result-heading">
          <label for="decryptedOutput">Original message</label>
          <button class="copy-button" id="copyDecrypted" type="button" disabled>Copy</button>
        </div>
        <textarea id="decryptedOutput" class="output" rows="5" placeholder="The unlocked message will appear here..." readonly></textarea>
        <p class="hint">Wrong passwords and modified data are rejected automatically.</p>
      </article>
    </section>

    <div id="status" class="status" role="status" aria-live="polite"></div>

    <footer>
      <span>AES-256-GCM · PBKDF2-SHA-256</span>
      <span>Your password and message stay in this browser.</span>
    </footer>
  </main>
</body>
</html>
