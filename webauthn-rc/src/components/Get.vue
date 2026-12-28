<template>
  <div class="container is-size-9">
    <div class="mt-3 mb-5">
      <label>※「認証」ボタンをクリックすることでWebAuthnにおける認証レスポンスを確認できます。</label>
    </div>
    <div class="rows">
      <div class="row">
        <div class="my-3">
          <input
            type="button"
            value="認証"
            class="button is-primary px-6"
            @click="get()"
          />
        </div>
        <div v-if="sendResponse">
          <input type="checkbox" id="send-get-agree" checked v-model="provideInfo"><label class="pl-1" for="send-get-agree">レスポンスの情報を学認AAL2認証器レジストリに提供する</label>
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
            <div class="field">
              <label class="label is-small">rpid</label>
              <div class="control">
                <input
                  class="input is-small"
                  type="text"
                  placeholder="rp.id"
                  v-model="reqRpid"
                />
              </div>
            </div>
            <label class="label is-small">allowCredentials[]</label>
            <div
              class="field box"
              v-for="(allowCredential, index) in reqAllowCredentials"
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
                      v-model="allowCredential.type"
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
                        v-model="allowCredential.transports"
                      />
                      usb
                    </label>
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="ble"
                        v-model="allowCredential.transports"
                      />
                      ble
                    </label>
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="nfc"
                        v-model="allowCredential.transports"
                      />
                      nfc
                    </label>
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="internal"
                        v-model="allowCredential.transports"
                      />
                      internal
                    </label>
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="hybrid"
                        v-model="allowCredential.transports"
                      />
                      hybrid
                    </label>
                    <label class="checkbox">
                      <input
                        type="checkbox"
                        value="smart-card"
                        v-model="allowCredential.transports"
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
                  v-model="allowCredential.id"
                />
              </div>
            </div>

            <div class="field">
              <input
                type="button"
                value="Add allowCredentials"
                class="button is-primary is-small"
                @click="addAllowCredentials()"
              />
            </div>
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
            <div class="field">
              <label class="label is-small">userVerification</label>
              <div class="control">
                <input
                  class="input is-small"
                  type="text"
                  placeholder="preferred"
                  v-model="reqUserVerification"
                />
              </div>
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
              <label class="label is-small">Autofill</label>
              <div class="columns">
                <div class="column">
                  <div class="control">
                    <input
                      class="input is-small" autocomplete="username webauthn"
                      type="text"
                    />
                  </div>
                </div>
                <div class="column">
                <b-field>
                    <b-switch v-model="isConditionalUIEnabled">
                        Conditional UI
                    </b-switch>
                </b-field>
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
            v-model="fromGetResponseJson"
            class="response-json-text"
            readonly
            placeholder="ここに結果が表示されます。"/>
        </div>
      </div>
      <div class="row my-3">
        <a
          :href="url"
          v-if="isUrlAvailable"
          download="WebAuthn-Get-Response.json"
        >
          JSONダウンロード
        </a>
      </div>
    </div>
    <Dialog
      :is-visible="showDialog"
      :can-close-on-backdrop="true"
      :response-json="fromGetResponseJson"
      :request-json="createdRequestJson"
      submit-path="./api/saveGetResponse"
      @close="showDialog = false"
      >
    </Dialog>
  </div>
</template>

<script>
import Config from '@/config.js';
import Dialog from './Dialog.vue';
import { parseHex, parseInteger } from '@/validate.js';

const config = await Config.load();
const defaults = config.defaults;

export default {
  components: {
    Dialog
  },
  props: {
    // 「認証」タブを表示中かどうか。非表示の間は Conditional UI の待機を中断する
    active: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      // Conditional UI は入力欄の表示が必要なため、初期値がオンなら開いておく
      isExpanded: defaults.get.isConditionalUIEnabled,
      errorType: "",
      errorMessage: "",
      isConditionalUIEnabled: defaults.get.isConditionalUIEnabled,
      reqRpid: window.location.hostname,
      reqAllowCredentials: defaults.get.allowCredentials,
      reqTimeout: defaults.get.timeout,
      reqChallenge: this.generateChallenge(),
      reqUserVerification: defaults.get.userVerification,
      reqHints: defaults.get.hints,
      getResponse: {},
      createdRequestJson: '',
      url: "#",
      sendResponse: config.sendResponse?.enabled,
      provideInfo: !!config.sendResponse?.enabled,
      showDialog: false
    };
  },
  computed: {
    getResponseView: function() {
      // refference https://medium.com/@herrjemand/verifying-fido2-responses-4691288c8770
      let result = {};
      result.id = this.getResponse.id;
      result.type = this.getResponse.type;
      if (this.getResponse.response) {
        /** clientDataJSON */
        let enc = new TextDecoder("utf-8");
        result.clientDataJSON = enc.decode(this.getResponse.response.clientDataJSON);
        try {
          result.clientDataJSON = JSON.parse(result.clientDataJSON);
        } catch(e) { /* ignore */ }

        /** attestationObject */
        const vanillacbor = require("vanillacbor");

        let buffer = Buffer.from(
          this.getResponse.response.authenticatorData,
          "base64"
        );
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

        result.signCount = buffer.readUInt32BE(0);
        buffer = buffer.slice(4);

        if (result.ed) {
          let extensionsDataLength = vanillacbor.decodeOnlyFirst(buffer)
            .byteLength;

          let coseExtensionsDataBuffer = buffer.slice(0, extensionsDataLength);
          buffer = buffer.slice(extensionsDataLength);
          result.coseExtensionsDataBuffer = coseExtensionsDataBuffer.toString(
            "hex"
          );
        }

        result.userHandle = Array.prototype.map
          .call(new Uint8Array(this.getResponse.response.userHandle), x =>
            ("00" + x.toString(16)).slice(-2)
          )
          .join("");
        result.signature = Array.prototype.map
          .call(new Uint8Array(this.getResponse.response.signature), x =>
            ("00" + x.toString(16)).slice(-2)
          )
          .join("");

        if (buffer.byteLength)
          throw new Error(
            "Failed to decode authData! Leftover bytes been detected!"
          );
      }

      return result;
    },
    fromGetResponseJson: function(){
      if (this.errorType) {
        return JSON.stringify({
          errorType: this.errorType,
          errorMessage: this.errorMessage
        }, null, 2);
      }
      else{
        const result = JSON.stringify(this.getResponseView, null, 2);
        if (result == "{}") return "";
        return result;
      }
    },
    isUrlAvailable: function(){
      return this.url != "#"
    },
    shouldRunConditional: function() {
      return this.active && this.isConditionalUIEnabled;
    }
  },
  watch: {
    shouldRunConditional: {
      immediate: true,
      handler(newVal) {
        if (newVal) {
          this.startConditional();
        } else {
          this.stopConditional();
        }
      }
    }
  },
  beforeDestroy() {
    this.stopConditional();
  },
  methods: {
    buildGetRequest() {
      let request = {};
      request.publicKey = {};
      if (this.reqRpid) {
        request.publicKey.rpId = this.reqRpid;
      }
      request.publicKey.allowCredentials = [];
      for (let i = 0; i < this.reqAllowCredentials.length; i++) {
        let exist = false;
        let allowCredential = this.reqAllowCredentials[i];
        let credentials = {};
        if (allowCredential.id) {
          credentials.id = parseHex("allowCredentials の id", allowCredential.id);
          exist = true;
        }
        if (allowCredential.type) {
          credentials.type = allowCredential.type;
          exist = true;
        }
        if (allowCredential.transports?.length > 0) {
          credentials.transports = allowCredential.transports;
          exist = true;
        }
        if (exist) {
          request.publicKey.allowCredentials.push(credentials);
        }
      }
      if (this.reqUserVerification) {
        request.publicKey.userVerification = this.reqUserVerification;
      }
      if(this.reqHints.length > 0) {
        request.publicKey.hints = this.reqHints;
      }
      if (this.reqTimeout !== "" && this.reqTimeout !== null) {
        request.publicKey.timeout = parseInteger("timeout", this.reqTimeout);
      }
      request.publicKey.challenge = parseHex("challenge", this.reqChallenge);
      return request;
    },
    async get() {
      // 待機中の Conditional UI があると要求が競合するため、先に終わらせる
      this.isConditionalUIEnabled = false;
      await this.stopConditional();
      await this.requestCredential();
    },
    startConditional() {
      const controller = new AbortController();
      const finished = this.requestCredential(controller).then(() => {
        // 完了・失敗したら待機は終わっているので、スイッチをオフに戻す
        if (!controller.signal.aborted) {
          this.isConditionalUIEnabled = false;
        }
      });
      this.conditional = { controller, finished };
    },
    async stopConditional() {
      const conditional = this.conditional;
      if (!conditional) {
        return;
      }
      this.conditional = null;
      conditional.controller.abort();
      await conditional.finished;
    },
    // conditionalController を渡すと Conditional UI として要求する
    async requestCredential(conditionalController) {
      // reset
      this.errorType = "";
      this.errorMessage = "";
      this.getResponse = {};
      this.clearDownload();

      try {
        const builtRequest = this.buildGetRequest();
        this.createdRequestJson = JSON.stringify(builtRequest, null, 2);
        if (conditionalController) {
          builtRequest.mediation = 'conditional';
          builtRequest.signal = conditionalController.signal;
        }

        // call webauthn api
        this.getResponse = await navigator.credentials.get(builtRequest);

        const blob = new Blob([this.fromGetResponseJson], { type: 'application/json' });
        this.url = URL.createObjectURL(blob);
        if (this.provideInfo) {
          this.showDialog = true;
        }
      } catch (err) {
        if (conditionalController?.signal.aborted) {
          return; // 利用者の操作による中断はエラーとして扱わない
        }
        console.log("Get Error", err);
        this.errorType = err.name;
        this.errorMessage = err.message;
        this.clearDownload();
      }
    },
    clearDownload() {
      if (this.isUrlAvailable) {
        URL.revokeObjectURL(this.url);
        this.url = "#";
      }
    },
    generateChallenge() {
      this.reqChallenge = require("crypto")
        .randomBytes(32)
        .toString("hex");
      return this.reqChallenge;
    },
    addAllowCredentials() {
      this.reqAllowCredentials.push({ type: "public-key", transports: [] });
    },
  }
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
  .primary-color{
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
  textarea.textarea {
    min-height: 30rem;
    max-height: unset;
  }
  label[for=send-get-agree] {
    color: #629;
  }
</style>
