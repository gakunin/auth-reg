<template>
  <div class="container is-size-9">
    <div class="mt-3 mb-5">
      <label>
        ※ ユーザ名を入力し、パスキーを登録ボタンをクリックすることでWebAuthnにおける登録レスポンスを確認できます。
      </label>
    </div>
    <div class="rows">
      <div class="row">
        <div class="mb-1">
          <label class="user-name-title">ユーザ名 (user.name)</label>
        </div>
        <div style="width: 500px; display: inline-block">
          <input
            class="input is-small"
            type="text"
            placeholder="user.name"
            v-model="reqUserName"
            v-on:input="userNameInput"
            v-bind:class="inputError ? 'has-error' : ''"
          />
        </div>
        <div v-if="inputError">
          <span class="input-error-msg pl-1">ユーザ名を入力してください</span>
        </div>
        <div>
          <span class="input-description">※ ユーザ名にはメールアドレスなどユーザを一意に識別する文字列を指定する</span>
        </div>

        <div class="mt-4 mb-3">
          <input
            type="button"
            value="パスキーを登録"
            class="button is-primary px-6"
            @click="create()"
          />
        </div>
        <div v-if="sendResponse">
          <input type="checkbox" id="send-agree" checked v-model="provideInfo"><label class="pl-1" for="send-agree">レスポンスの情報を学認AAL2認証器レジストリに提供する</label>
        </div>
        <div class="my-3">
          <label @click="isExpanded = !isExpanded">
            {{ isExpanded ? '▼オプション指定' : '▶オプション指定' }}
          </label>
        </div>
        <b-collapse
          :open.sync="isExpanded"
          aria-id="contentIdForA11y"
        >
          <div class="option-border p-3 my-3">
            <div class="columns">
              <div class="column">
                <div class="field">
                  <label class="label is-small">rp.name</label>
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="rp.name"
                      v-model="reqRpName"
                    />
                  </div>
                </div>
              </div>
              <div class="column">
                <div class="field">
                  <label class="label is-small">rp.id</label>
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="rp.id"
                      v-model="reqRpid"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="field">
              <label class="label is-small">rp.icon</label>
              <div class="control">
                <input
                  class="input is-small"
                  type="text"
                  placeholder="https://example/rp.png"
                  v-model="reqRpIcon"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-small">user.id(hex)</label>
              <div class="columns">
                <div class="column">
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="user.id"
                      v-model="reqUserId"
                    />
                  </div>
                </div>
                <div class="column">
                  <input
                    type="button"
                    value="Generate"
                    class="button is-primary is-small"
                    @click="generateRandomUserId()"
                  />
                </div>
              </div>
            </div>
            <div class="columns">
              <div class="column">
                <div class="field">
                  <label class="label is-small">user.displayName</label>
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="user.displayName"
                      v-model="reqUserDisplayName"
                    />
                  </div>
                </div>
              </div>
              <div class="column">
                <div class="field">
                  <label class="label is-small">user.icon</label>
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="https://example/rp.png"
                      v-model="reqUserIcon"
                    />
                  </div>
                </div>
              </div>
            </div>
            <label class="label is-small">pubKeyCredParams[]</label>
            <div
              class="field box"
              v-for="(pubKeyCredParam, index) in reqPubKeyCredParams"
              v-bind:key="index"
            >
              <div class="columns">
                <div class="column">
                  <label class="label is-small">.type</label>
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="public-key"
                      v-model="pubKeyCredParam.type"
                    />
                  </div>
                </div>
                <div class="column">
                  <label class="label is-small">.alg</label>
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="-7"
                      v-model="pubKeyCredParam.alg"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="field">
              <input
                type="button"
                value="Add pubKeyCredParam"
                class="button is-primary is-small"
                @click="addPubKeyCredParam()"
              />
            </div>
            <div class="columns">
              <div class="column">
                <div class="field">
                  <label class="label is-small">attestation</label>
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="none or direct or indirect"
                      v-model="reqAttestation"
                    />
                  </div>
                </div>
              </div>
              <div class="column">
                <div class="field">
                  <label class="label is-small">timeout</label>
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="60000"
                      v-model="reqTimeout"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div class="field">
              <label class="label is-small">attestationFormats</label>
              <div class="control" style="font-size: 0.75rem;">
                <label class="checkbox">
                  <input
                    type="checkbox"
                    value="packed"
                    v-model="reqAttestationFormats"
                  />
                  packed
                </label>
                <label class="checkbox">
                  <input
                    type="checkbox"
                    value="tpm"
                    v-model="reqAttestationFormats"
                  />
                  tpm
                </label>
                <label class="checkbox">
                  <input
                    type="checkbox"
                    value="android-key"
                    v-model="reqAttestationFormats"
                  />
                  android-key
                </label>
                <label class="checkbox">
                  <input
                    type="checkbox"
                    value="android-safetynet"
                    v-model="reqAttestationFormats"
                  />
                  android-safetynet
                </label>
                <label class="checkbox">
                  <input
                    type="checkbox"
                    value="fido-u2f"
                    v-model="reqAttestationFormats"
                  />
                  fido-u2f
                </label>
                <label class="checkbox">
                  <input
                    type="checkbox"
                    value="apple"
                    v-model="reqAttestationFormats"
                  />
                  apple
                </label>
                <label class="checkbox">
                  <input
                    type="checkbox"
                    value="none"
                    v-model="reqAttestationFormats"
                  />
                  none
                </label>
              </div>
            </div>
            <div class="field">
              <label class="label is-small"
                >authenticatorSelection.authenticatorAttachment</label
              >
              <div class="control">
                <input
                  class="input is-small"
                  type="text"
                  placeholder="platform or cross-platform"
                  v-model="reqauthenticatorSelectionAuthenticationAttachment"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-small"
                >authenticatorSelection.requireResidentKey</label
              >
              <div class="control">
                <div class="select is-small">
                  <select v-model="reqauthenticatorSelectionRequireResidentKey">
                    <option :value="null">未指定</option>
                    <option :value="true">true</option>
                    <option :value="false">false</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="field">
              <label class="label is-small"
                >authenticatorSelection.residentKey</label
              >
              <div class="control">
                <input
                  class="input is-small"
                  type="text"
                  placeholder="required or preferred or discouraged"
                  v-model="reqauthenticatorSelectionResidentKey"
                />
              </div>
            </div>
            <div class="field">
              <label class="label is-small"
                >authenticatorSelection.userVerification</label
              >
              <div class="control">
                <input
                  class="input is-small"
                  type="text"
                  placeholder="preferred"
                  v-model="reqauthenticatorSelectionUserVerification"
                />
              </div>
            </div>
            <label class="label is-small">excludeCredentials[]</label>
            <div
              class="field box"
              v-for="(excludeCredential, index) in reqExcludeCredentials"
              v-bind:key="index"
            >
              <div class="columns">
                <div class="column">
                  <label class="label is-small">.type</label>
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="public-key"
                      v-model="excludeCredential.type"
                    />
                  </div>
                </div>
                <div class="column">
                  <label class="label is-small">.transports</label>
                  <div class="control" style="font-size: 0.75rem;">
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="usb"
                        v-model="excludeCredential.transports"
                      />
                      usb
                    </label>
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="ble"
                        v-model="excludeCredential.transports"
                      />
                      ble
                    </label>
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="nfc"
                        v-model="excludeCredential.transports"
                      />
                      nfc
                    </label>
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="internal"
                        v-model="excludeCredential.transports"
                      />
                      internal
                    </label>
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="hybrid"
                        v-model="excludeCredential.transports"
                      />
                      hybrid
                    </label>
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="smart-card"
                        v-model="excludeCredential.transports"
                      />
                      smart-card
                    </label>
                  </div>
                </div>
              </div>
              <label class="label is-small">.id(hex)</label>
              <div class="control">
                <input
                  class="input is-small"
                  type="text"
                  placeholder="id"
                  v-model="excludeCredential.id"
                />
              </div>
            </div>
            <div class="field">
              <input
                type="button"
                value="Add excludeCredentials"
                class="button is-primary is-small"
                @click="addExcludeCredentials()"
              />
            </div>
            <div class="field">
              <label class="label is-small">challenge(hex)</label>
              <div class="columns">
                <div class="column">
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="challenge"
                      v-model="reqChallenge"
                    />
                  </div>
                </div>
                <div class="column">
                  <input
                    type="button"
                    value="Generate"
                    class="button is-primary is-small"
                    @click="generateChallenge()"
                  />
                </div>
              </div>
            </div>
            <div class="field">
              <label class="label is-small">hints</label>
              <div class="control" style="font-size: 0.75rem;">
                <label class="checkbox">
                  <input
                    type="checkbox"
                    value="security-key"
                    v-model="reqHints"
                  />
                  security-key
                </label>
                <label class="checkbox">
                  <input
                    type="checkbox"
                    value="client-device"
                    v-model="reqHints"
                  />
                  client-device
                </label>
                <label class="checkbox">
                  <input
                    type="checkbox"
                    value="hybrid"
                    v-model="reqHints"
                  />
                  hybrid
                </label>
              </div>
            </div>
            <div class="field">
              <label class="label is-small">extensions</label>
              <div class="columns">
                <div class="column">
                  <div class="control">
                    <input
                      class="input is-small"
                      type="text"
                      placeholder="extensions"
                      v-model="reqExtensions"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </b-collapse>
      </div>
      <div class="row">
        <div class="bottom-border mt-5">
          <label class="primary-color">レスポンス</label>
        </div>
        <div class="my-3">
          <b-input
            type="textarea"
            class="response-json-text"
            v-model="fromCreateResponseJson"
            readonly
            placeholder="ここに結果が表示されます。"/>
        </div>
      </div>
      <div class="row my-3">
        <a
          :href="url"
          v-if="isUrlAvailable"
          download="WebAuthn-Create-Response.json"
        >
          JSONダウンロード
        </a>
      </div>
    </div>
    <Dialog
      :is-visible="showDialog"
      :can-close-on-backdrop="true"
      :response-json="fromCreateResponseJson"
      :request-json="createdRequestJson"
      submit-path="./api/saveCreateResponse"
      @close="showDialog = false"
      >
    </Dialog>
  </div>
</template>

<script>
import Config from '@/config.js';
import Dialog from './Dialog.vue';
import { parseHex, parseInteger, parseJsonObject, parseOptionalBoolean } from '@/validate.js';

const config = await Config.load();
const defaults = config.defaults;

export default {
  components: {
    Dialog
  },
  data() {
    return {
      isExpanded: false,
      errorType: "",
      errorMessage: "",
      reqRpName: defaults.create.rpName,
      reqRpid: window.location.hostname,
      reqRpIcon: defaults.create.rpIcon,
      reqUserId: this.generateRandomUserId(),
      reqUserName: defaults.create.userName,
      reqUserIcon: defaults.create.userIcon,
      reqUserDisplayName: defaults.create.userDisplayName,
      reqPubKeyCredParams: defaults.create.pubKeyCredParams,
      reqauthenticatorSelectionAuthenticationAttachment: defaults.create.authenticatorSelectionAuthenticatorAttachment,
      reqauthenticatorSelectionRequireResidentKey: parseOptionalBoolean(
        "authenticatorSelection.requireResidentKey",
        defaults.create.authenticatorSelectionRequireResidentKey
      ),
      reqauthenticatorSelectionResidentKey: defaults.create.authenticatorSelectionResidentKey,
      reqauthenticatorSelectionUserVerification: defaults.create.authenticatorSelectionUserVerification,
      reqAttestation: defaults.create.attestation,
      reqAttestationFormats: defaults.create.attestationFormats,
      reqTimeout: defaults.create.timeout,
      reqChallenge: this.generateChallenge(),
      reqExcludeCredentials: defaults.create.excludeCredentials,
      reqHints: defaults.create.hints,
      reqExtensions: defaults.create.extensions,
      createResponse: {},
      createdRequestJson: '',
      url: "#",
      sendResponse: config.sendResponse?.enabled,
      provideInfo: !!config.sendResponse?.enabled,
      showDialog: false,
      inputError: ''
    };
  },
  computed: {
    createResponseView: function() {
      // refference https://medium.com/@herrjemand/verifying-fido2-responses-4691288c8770
      let result = {};
      result.getClientExtensionResults = this.createResponse.getClientExtensionResults;
      result.id = this.createResponse.id;
      result.type = this.createResponse.type;
      if (this.createResponse.response) {
        result.getTransports = this.createResponse.response.getTransports;
        /** clientDataJSON */
        let enc = new TextDecoder("utf-8");
        result.clientDataJSON = enc.decode(this.createResponse.response.clientDataJSON);
        try {
          result.clientDataJSON = JSON.parse(result.clientDataJSON);
        } catch(e) { /* ignore */ }

        /** attestationObject */
        const cbor = require("cbor");
        const vanillacbor = require("vanillacbor");

        let attestationObject = cbor.decodeAllSync(
          Buffer.from(this.createResponse.response.attestationObject, 'utf-8')
        )[0];
        result.fmt = attestationObject.fmt;
        result.attStmt = attestationObject.attStmt;

        let buffer = attestationObject.authData;
        let rpIdHash = buffer.slice(0, 32);
        buffer = buffer.slice(32);
        result.rpIdHash = rpIdHash.toString("hex");

        /* Flags */
        let flagsBuffer = buffer.slice(0, 1);
        buffer = buffer.slice(1);
        let flagsInt = flagsBuffer[0];
        result.up = !!(flagsInt & 0x01);
        result.uv = !!(flagsInt & 0x04);
        result.be = !!(flagsInt & 0x08);
        result.bs = !!(flagsInt & 0x10);
        result.at = !!(flagsInt & 0x40);
        result.ed = !!(flagsInt & 0x80);

        let counterBuffer = buffer.slice(0, 4);
        buffer = buffer.slice(4);
        result.signCount = counterBuffer.readUInt32BE(0);

        /* Attested credential data */
        if (result.at) {
          let aaguid = buffer.slice(0, 16).toString("hex");
          buffer = buffer.slice(16);
          let aaguidBuffer = `${aaguid.slice(0, 8)}-${aaguid.slice(
            8,
            12
          )}-${aaguid.slice(12, 16)}-${aaguid.slice(16, 20)}-${aaguid.slice(
            20
          )}`;
          result.aaguid = aaguidBuffer;

          let credIdLenBuffer = buffer.slice(0, 2);
          buffer = buffer.slice(2);
          let credIdLen = credIdLenBuffer.readUInt16BE(0);
          let credIdBuffer = buffer.slice(0, credIdLen);
          buffer = buffer.slice(credIdLen);
          result.credentialId = credIdBuffer.toString("hex");

          let pubKeyLength = vanillacbor.decodeOnlyFirst(buffer).byteLength;
          let cosePublicKeyBuffer = buffer.slice(0, pubKeyLength);
          buffer = buffer.slice(pubKeyLength);
          result.credentialPublicKey = cosePublicKeyBuffer.toString("hex");
        }

        if (result.ed) {
          let extensionsDataLength = vanillacbor.decodeOnlyFirst(buffer)
            .byteLength;
          result.extensionsDataLength = extensionsDataLength;
          let coseExtensionsDataBuffer = buffer.slice(0, extensionsDataLength);
          buffer = buffer.slice(extensionsDataLength);
          result.extensions = cbor.decodeAllSync(coseExtensionsDataBuffer)[0];
        }

        if (buffer.byteLength)
          throw new Error(
            "Failed to decode authData! Leftover bytes been detected!"
          );
      }

      return result;
    },
    fromCreateResponseJson: function(){
      if (this.errorType) {
        return JSON.stringify({
          errorType: this.errorType,
          errorMessage: this.errorMessage
        }, null, 2);
      }
      else{
        const result = JSON.stringify(this.createResponseView, null, 2);
        if (result == "{}") return "";
        return result;
      }
    },
    isUrlAvailable: function(){
      return this.url != "#"
    }
  },
  methods: {
    buildCreateRequest() {
      let request = {};
      request.publicKey = {};
      request.publicKey.rp = {};
      request.publicKey.rp.name = this.reqRpName;
      request.publicKey.rp.id = this.reqRpid;
      request.publicKey.rp.icon = this.reqRpIcon;
      request.publicKey.user = {};
      request.publicKey.user.id = parseHex("user.id", this.reqUserId, { required: true });
      request.publicKey.user.name = this.reqUserName;
      request.publicKey.user.icon = this.reqUserIcon;
      request.publicKey.user.displayName = this.reqUserDisplayName;
      request.publicKey.pubKeyCredParams = this.reqPubKeyCredParams.map(param => ({
        type: param.type,
        alg: parseInteger("pubKeyCredParams の alg", param.alg)
      }));
      request.publicKey.authenticatorSelection = {};
      if (this.reqauthenticatorSelectionAuthenticationAttachment) {
        request.publicKey.authenticatorSelection.authenticatorAttachment = this.reqauthenticatorSelectionAuthenticationAttachment;
      }
      if (this.reqauthenticatorSelectionRequireResidentKey !== null) {
        request.publicKey.authenticatorSelection.requireResidentKey = this.reqauthenticatorSelectionRequireResidentKey;
      }
      if (this.reqauthenticatorSelectionResidentKey) {
        request.publicKey.authenticatorSelection.residentKey = this.reqauthenticatorSelectionResidentKey;
      }
      if (this.reqauthenticatorSelectionUserVerification) {
        request.publicKey.authenticatorSelection.userVerification = this.reqauthenticatorSelectionUserVerification;
      }
      request.publicKey.attestation = this.reqAttestation;
      if(this.reqAttestationFormats.length > 0) {
        request.publicKey.attestationFormats = [...this.reqAttestationFormats];
      }
      if (this.reqTimeout !== "" && this.reqTimeout !== null) {
        request.publicKey.timeout = parseInteger("timeout", this.reqTimeout);
      }
      request.publicKey.challenge = parseHex("challenge", this.reqChallenge);

      request.publicKey.excludeCredentials = [];
      for (let i = 0; i < this.reqExcludeCredentials.length; i++) {
        let exist = false;
        let excludeCredential = this.reqExcludeCredentials[i];
        let credentials = {};
        if (excludeCredential.id) {
          credentials.id = parseHex("excludeCredentials の id", excludeCredential.id);
          exist = true;
        }
        if (excludeCredential.type) {
          credentials.type = excludeCredential.type;
          exist = true;
        }
        if (excludeCredential.transports?.length > 0) {
          credentials.transports = [...excludeCredential.transports];
          exist = true;
        }
        if (exist) {
          request.publicKey.excludeCredentials.push(credentials);
        }
      }
      if(this.reqHints.length > 0) {
        request.publicKey.hints = [...this.reqHints];
      }
      if(this.reqExtensions?.trim()) {
        request.publicKey.extensions = parseJsonObject("extensions", this.reqExtensions);
      }
      return request;
    },
    create() {
      if (!this.reqUserName) {
        return this.inputError = true;
      }

      // reset
      this.errorType = "";
      this.errorMessage = "";
      this.createResponse = {};
      this.clearDownload();

      let builtRequest;
      try {
        builtRequest = this.buildCreateRequest();
      } catch (err) {
        this.errorType = err.name;
        this.errorMessage = err.message;
        return;
      }

      // call webauthn api
      this.createdRequestJson = JSON.stringify(builtRequest, null, 2);

      navigator.credentials
        .create(builtRequest)
        .then(res => {
          this.createResponse = res;
          this.createResponse.getClientExtensionResults = res.getClientExtensionResults();
          if (this.createResponse.response && this.createResponse.response.getTransports) {
            this.createResponse.response.getTransports = res.response.getTransports();
          } else {
            this.createResponse.response.getTransports = "getTransports() is undefined";
          }
          const blob = new Blob([this.fromCreateResponseJson], { type: 'application/json' });
          this.url = URL.createObjectURL(blob);
          if (this.provideInfo) {
            this.showDialog = true;
          }
        })
        .catch(err => {
          console.log("Create Error", err);
          this.errorType = err.name;
          this.errorMessage = err.message;
          this.clearDownload();
        });
    },
    clearDownload() {
      if (this.isUrlAvailable) {
        URL.revokeObjectURL(this.url);
        this.url = "#";
      }
    },
    generateRandomUserId() {
      this.reqUserId = require("crypto")
        .randomBytes(32)
        .toString("hex");
      return this.reqUserId;
    },
    generateChallenge() {
      this.reqChallenge = require("crypto")
        .randomBytes(32)
        .toString("hex");
      return this.reqChallenge;
    },
    addExcludeCredentials() {
      this.reqExcludeCredentials.push({ transports: [] });
    },
    addPubKeyCredParam() {
      this.reqPubKeyCredParams.push({ type: "public-key" });
    },
    userNameInput() {
      if (!this.inputError) {
        return;
      }
      if (this.reqUserName) {
        this.inputError = "";
      }
    }
  }
};

</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
  label.user-name-title {
    font-size: 0.85rem;
    color: #555;
  }
  span.input-error-msg {
    font-size: 0.75rem;
    font-weight: bold;
    color: #d33;
  }
  span.input-description {
    font-size: 0.75rem;
    color: #888;
  }
  label.primary-color{
    color: #7957d5;
    font-size: 1rem;
    font-weight: bold;
  }
  .bottom-border{
    border-bottom: solid 1px #dbdbdb;
  }
  .option-border{
    border: 1px
    solid #888888;
    border-radius: 5px;
  }
  label[for=send-agree] {
    color: #629;
  }
input.has-error {
  border-color: #c44;
}
</style>