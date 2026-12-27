# Secret Message

A small PHP-served web app that encrypts text in the browser and displays the encrypted payload as a string of binary digits.

## Features

- Encrypt and decrypt text with a password.
- AES-256-GCM authenticated encryption.
- PBKDF2-SHA-256 derives the encryption key from the password.
- A fresh cryptographically random salt and IV are generated for every encryption.
- Portable binary output; whitespace is accepted when pasting it back.
- English and Persian (RTL) interface.
- Light and dark themes, with preferences saved locally in the browser.
- Custom SVG favicon.
- No message or password is sent to PHP or stored by this project.

## Requirements

- PHP 8.0+ (the page itself uses no PHP extensions).
- A modern browser with Web Crypto API support.
- HTTPS in production. Browsers allow Web Crypto on `localhost` for local development.

## Run locally

```bash
php -S localhost:8000
```

Then open http://localhost:8000.

## Deploy on Apache

1. Copy the project directory into your Apache document root, for example `/var/www/html/secret-message/`.
2. Ensure Apache has PHP support enabled.
3. Visit the corresponding HTTPS URL.

The app does not need a database, API endpoint, or writable directory.

## Binary message format

The binary string represents these bytes in order:

| Field | Length |
|---|---:|
| Format version | 1 byte |
| PBKDF2 salt | 16 bytes |
| AES-GCM IV | 12 bytes |
| AES-GCM ciphertext and authentication tag | Remaining bytes |

The current format version is `1`. PBKDF2 uses SHA-256 with 310,000 iterations and derives a 256-bit AES key. AES-GCM uses a 128-bit authentication tag.

## Security notes

- The password and plaintext are processed locally by the browser; this project does not send them to the PHP server.
- Share the binary message and password through separate channels.
- Anyone who has both the binary message and its password can decrypt it.
- Binary encoding is only a text representation. It does not add security; AES-GCM provides encryption and integrity protection.
- Use HTTPS when hosting the app publicly. Do not enter sensitive information on an untrusted or modified copy of the page.
