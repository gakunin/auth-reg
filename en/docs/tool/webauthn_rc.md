# WebAuthn Response Checker

The WebAuthn Response Checker is a tool for viewing the responses of WebAuthn-compliant authenticators in your browser. The tool's interface is available in Japanese only.

[Open the WebAuthn Response Checker](/webauthn-rc/){ .md-button .md-button--primary target="_blank" }

## 1.Before You Use This Tool

- Your input and the authenticator's responses are processed only within your browser. They are not sent to or stored on a server.
- When you register a passkey, a passkey for `level2.gakunin.jp` is saved on your device, password manager, or security key. When you have finished checking, delete any passkeys you no longer need from the settings of that device or password manager.
- You do not need to enter a real email address as the user name. Any string, such as `test@example.com`, will work.
- This tool is for checking how an authenticator behaves. The results do not indicate conformance with GakuNin AAL2.

## 2.Screen Layout

The following screen appears when you open the WebAuthn Response Checker.

![Top screen](../img/webauthn-rc/top.png){ width="800" }

There are two tabs at the top of the screen: 登録 (Registration) (①) and 認証 (Authentication) (②).

- Registration: Registers an authenticator according to the WebAuthn specification and shows the response.
- Authentication: Authenticates with an authenticator according to the WebAuthn specification and shows the response.

For details on registration and authentication, see the [W3C WebAuthn Level 3 specification](https://www.w3.org/TR/webauthn-3/#sctn-api).

## 3.Registration

Click the 登録 (Registration) tab to display the following screen.

![Registration screen](../img/webauthn-rc/create.png){ width="800" }

Enter any string in the user name field (①) and click the パスキーを登録 (Register a passkey) button (②). The authenticator then verifies your identity. If more than one authenticator is available, select the one to use. The following is an example on macOS.

![OS identity verification dialog](../img/webauthn-rc/os-signin.png){ width="300" }

When verification is complete, the authenticator's response appears in the response field (③).

![Registration response](../img/webauthn-rc/create-res.png){ width="800" }

Click the JSONダウンロード (Download JSON) link (④) to save the contents of the response field as a file.

Click オプション指定 (Options) (⑤) to specify the parameters of the registration request sent to the authenticator. Enter values in the parameter fields (⑥), and then click the パスキーを登録 button.

![Registration options](../img/webauthn-rc/create-options.png){ width="800" }

## 4.Authentication

Click the 認証 (Authentication) tab to display the following screen.

![Authentication screen](../img/webauthn-rc/get.png){ width="800" }

Click the 認証 (Authenticate) button (①) to display the authenticator selection dialog. If only one passkey is registered, this selection may be skipped. The following is an example on macOS.

![Authenticator selection dialog](../img/webauthn-rc/select.png){ width="300" }

After you select an authenticator, it verifies your identity.

![OS identity verification dialog](../img/webauthn-rc/os-signin.png){ width="300" }

When verification is complete, the authenticator's response appears in the response field (②).

![Authentication response](../img/webauthn-rc/get-res.png){ width="800" }

Click the JSONダウンロード (Download JSON) link (③) to save the contents of the response field as a file.

Click オプション指定 (Options) (④) to specify the parameters of the request sent to the authenticator. Enter values in the parameter fields (⑤), and then click the 認証 button. In the current version, changes to the `rpid` field are not applied to the authentication request.

![Authentication options](../img/webauthn-rc/get-options.png){ width="800" }

## 5.License

This tool is a modified version of [webauthn-viewer](https://github.com/inabajunmr/webauthn-viewer) (MIT License). For the copyright and permission notices of webauthn-viewer and the bundled libraries, see the [license notices](/webauthn-rc/LICENSES.txt).
