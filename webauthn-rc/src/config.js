
import * as yaml from 'js-yaml';

class Config {
  static defaultObject() {
    return {
      sendResponse: {
        enabled: false
      },
      defaults: {
        create: {
          reqRpName: "",
          reqRpIcon: "",
          reqUserName: "",
          reqUserIcon: "",
          reqUserDisplayName: "",
          reqPubKeyCredParams: [],
          reqauthenticatorSelectionAuthenticationAttachment: "",
          reqauthenticatorSelectionRequireResidentKey: null,
          reqauthenticatorSelectionResidentKey: "",
          reqauthenticatorSelectionUserVerification: "preferred",
          reqAttestation: "direct",
          reqAttestationFormats: [],
          reqTimeout: 60000,
          reqExcludeCredentials: [],
          reqHints: [],
          reqExtensions: ""
        },
        get: {
          isConditionalUIEnabled: false,
          reqAllowCredentials: [],
          reqTimeout: 60000,
          reqUserVerification: "preferred",
          reqHints: []
        }
      }
    }
  }

  static async load() {
    const response = await fetch("./config.yml");

    if (!response.ok) {
      return this.defaultObject();
    }

    let body = await response.text();

    if (!body) {
      return this.defaultObject();
    }

    try {
      return yaml.load(body);
    }
    catch (e) {
      console.error("[ERROR]: ", e);
      return this.defaultObject();
    }
  }
}

export default Config;
