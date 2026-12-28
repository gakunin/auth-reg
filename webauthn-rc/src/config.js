import * as yaml from 'js-yaml';

class Config {
  // config.yml を読み込めない場合や、項目が省略された場合に使う初期値。
  // 項目名は config.yml と揃えること。
  static defaultObject() {
    return {
      sendResponse: {
        enabled: false
      },
      defaults: {
        create: {
          rpName: "WebAuthn Response Checker[Gakunin]",
          rpIcon: "",
          userName: "",
          userIcon: "",
          userDisplayName: "",
          pubKeyCredParams: [
            { type: "public-key", alg: -7 },
            { type: "public-key", alg: -257 }
          ],
          authenticatorSelectionAuthenticatorAttachment: "",
          authenticatorSelectionRequireResidentKey: null,
          authenticatorSelectionResidentKey: "preferred",
          authenticatorSelectionUserVerification: "preferred",
          attestation: "direct",
          attestationFormats: [],
          timeout: 60000,
          excludeCredentials: [],
          hints: [],
          extensions: "{\"credProps\":true}"
        },
        get: {
          isConditionalUIEnabled: false,
          allowCredentials: [],
          timeout: 60000,
          userVerification: "preferred",
          hints: []
        }
      }
    }
  }

  static merge(loaded) {
    const base = this.defaultObject();
    return {
      sendResponse: { ...base.sendResponse, ...loaded?.sendResponse },
      defaults: {
        create: { ...base.defaults.create, ...loaded?.defaults?.create },
        get: { ...base.defaults.get, ...loaded?.defaults?.get }
      }
    };
  }

  static async load() {
    try {
      const response = await fetch("./config.yml");
      if (!response.ok) {
        return this.defaultObject();
      }
      return this.merge(yaml.load(await response.text()));
    }
    catch (e) {
      console.error("[ERROR]: ", e);
      return this.defaultObject();
    }
  }
}

export default Config;
