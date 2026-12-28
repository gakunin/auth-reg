---
hide:
  - navigation
---

# Updates (Last updated: 2026-12-28)

- Added the following to the tools under Relevant information (2026-12-28):
    - [WebAuthn Response Checker](tool/webauthn_rc.md)
- Added notes on use to the [WinAuth](authenticator/winauth.md) page (2026-12-28)
- Added the following to the list of registered authenticators (2026-11-30):
    - Apple Password Manager
    - Google Password Manager
    - OTPManager
- Updated the Risk Assessment Sheet for Authenticator Operation to the 3rd edition, adding Password Manager to the scope of the assessment (2026-11-30)
- Added the following to the list of registered authenticators (2025-06-16):
    - Authenticator (Authenticator.cc)
    - WinAuth
    - tiqr
- Updated the Risk Assessment Sheet for Authenticator Operation (2025-06-16)
- Added the following to the resources for relevant information (2024-08-26):
    - Resources
        - NIST SP 800-63Bsup1 Japanese Translation

# Registered Authenticators

## List of Registered Authenticators

〇: Factor used / △: One of these is used

| Authenticator Name or Compliance Standard | Authenticator Version | Providers | Authenticator Types | Authenticator Category | Factors |  |  | Approval Date | GakuNin Review Standards | Update Date |
|----|----|----|----|----|----|----|----|----|----|----|
|  |  |  |  |  | Possession | Biometric | Knowledge |  |  |  |
| [Google Authenticator](authenticator/g_authenticator.md) | 6.0 | Google | Single-Factor OTP Device | Single-Factor | 〇 |  |  | 2024/2/29 | Ver.1.0 | 2024/4/1 |
| [Microsoft Authenticator](authenticator/ms_authenticator.md) | 6.2312.8150 | Microsoft | Single-Factor OTP Device | Single-Factor | 〇 |  |  | 2024/2/29 | Ver.1.0 | 2024/4/1 |
| [FIDO(FIDO2)](authenticator/fido.md) | 1.2 Proposed Standard | Authenticator manufacturers that design and manufacture based on the specifications of the FIDO Alliance | Multi-Factor Cryptographic Device | Multi-Factor | 〇 | △ | △ | 2024/2/29 | Ver.1.0 | 2024/4/1 |
| [FIDO(CTAP1(U2F))](authenticator/fido.md) | 1.2 Proposed Standard | Authenticator manufacturers that design and manufacture based on the specifications of the FIDO Alliance | Single-Factor Cryptographic Device | Single-Factor | 〇 |  |  | 2024/2/29 | Ver.1.0 | 2024/4/1 |
| [FIDO(UAF)](authenticator/fido.md) | 1.2 Proposed Standard | Authenticator manufacturers that design and manufacture based on the specifications of the FIDO Alliance | Multi-Factor Cryptographic Device | Multi-Factor | 〇 | △ | △ | 2024/2/29 | Ver.1.0 | 2024/4/1 |
| [UPKI Digital Certificate Issuing Service: Client Certificate](authenticator/upki_clientcert.md) | Compliant with the specification changes on 2023-12-14 | SECOM Trust Systems Co., Ltd. | Single-Factor Cryptographic Software | Single-Factor | 〇 |  |  | 2024/3/29 | Ver.1.0 | 2024/4/1 |
| [tiqr](authenticator/tiqr.md) | iOS(3.3.2), Android(4.1.1) | SURF B.V. | Out-of-Band Device | Single-Factor | 〇 |  |  | 2025/3/31 | Ver.1.0 | 2025/3/31 |
| [Authenticator](authenticator/authenticator_cc.md) | 8.0.1 | mymindstorm, Sneezry | Single-Factor OTP Device | Single-Factor | 〇 |  |  | 2025/3/31 | Ver.1.0 | 2025/3/31 |
| [WinAuth](authenticator/winauth.md) | 3.5.1 | Colin Mackie. | Single-Factor OTP Device | Single-Factor | 〇 |  |  | 2025/3/31 | Ver.1.0 | 2026/12/28 |
| [Apple Password Manager](authenticator/apple_password_manager.md) | As of 2026/3/5 | Apple Inc. | Memorized Secret / Multi-Factor Cryptographic Software / Single-Factor OTP Device | Password Manager | 〇 | 〇 | 〇 | 2026/3/31 | Ver.1.0 | 2026/3/31 |
| [Google Password Manager](authenticator/google_password_manager.md) | As of 2026/3/5 | Google LLC | Memorized Secret / Multi-Factor Cryptographic Software | Password Manager | 〇 | 〇 | 〇 | 2026/3/31 | Ver.1.0 | 2026/3/31 |
| [OTPManager](authenticator/stickybit_otp_manager.md) | 1.0.7(iOS), 2.1.9(macOS) | Sticky Bit (Carlos de Boer Ver Voorn) | Single-Factor OTP Device | Single-Factor | 〇 |  |  | 2026/6/1 | Ver.1.0 | 2026/6/1 |
