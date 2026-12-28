 <template>
  <transition name="modal-fade">
    <div v-if="isVisible" class="modal-backdrop" @click.self="closeModal">
      <div
        class="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        aria-describedby="modalDescription"
      >
        <header id="modalTitle" class="modal-header">
          <slot name="header">
            <h2 v-if="requestSent">
              <span v-if="sendError">送信失敗</span>
              <span v-else>送信完了</span>
            </h2>
            <h2 v-else>送信確認</h2>
          </slot>
          <button
            type="button"
            class="btn-close"
            @click="close"
            aria-label="Close modal"
          >
            ×
          </button>
        </header>

        <section id="modalDescription" class="modal-body">
          <div v-if="requestSent" class="mb-2">
            <div v-if="sendError" class="finish-message failed-message">
              申し訳ございません。送信処理中にエラーが発生しました。<span class="space-20"></span>
              <a href="#" @click="close">閉じる</a>
            </div>
            <div v-else class="finish-message success-message">
              情報の送信が完了しました。<span class="space-20"></span>
              <a href="#" @click="close">閉じる</a>
            </div>
          </div>
          <div class="modal-body-div">
            <p>
              レスポンスの情報を学認AAL2認証器レジストリに提供することに同意し、情報をサーバに送信します。<br>よろしいですか？
            </p>
          </div>

          <div class="modal-body-div" style="display: flex; justify-content: center; margin-top: -10px">
            <button class="button is-primary" @click="confirmAction" v-bind:disabled="requestSent">同意し送信する</button>
            <span class="space-10"></span>
            <button class="button btn-secondary" @click="close" v-bind:disabled="requestSent">送信しない</button>
          </div>

          <div class="modal-body-div mt-3">
            <p style="color: #629">
              よろしければご利用の認証器の情報を教えてください（回答は任意です）
            </p>
          </div>

          <div class="modal-body-div">
            <label class="item-title w-180">デバイスの製造元:</label>
            <input v-model="vendor" type="text" class="input is-small" v-bind:disabled="requestSent">
            <div class="item-note">例: Yubico、Apple、Dell、HP、Android</div>
          </div>

          <div class="modal-body-div">
            <label class="item-title w-180">デバイスのモデル:</label>
            <input v-model="model" type="text" class="input is-small" v-bind:disabled="requestSent">
            <div class="item-note">例: YubiKey 5 NFC、iPhone 13、PC モデル名、MacBook Air 年式サイズ、MacBook Pro</div>
          </div>

          <div class="modal-body-div">
            <label class="item-title w-180">OSバージョン:</label>
            <input v-model="os" type="text" class="input is-small" v-bind:disabled="requestSent">
            <div class="item-note">例: iOS 13、macOS 10.5.8、Windows 10 22H2、Windows 11 22H2、Android 13</div>
          </div>

          <div class="modal-body-div">
            <label class="item-title w-180">ブラウザとそのバージョン:</label>
            <input v-model="browser" type="text" class="input is-small" v-bind:disabled="requestSent">
            <div class="item-note">例: Chrome 114、Firefox 114、Safari 18.6</div>
          </div>

          <div class="modal-body-div" style="display:flex">
            <label class="item-title w-180">
              事前にデバイスに認証情報(※)
              <br>を登録済みでしたか？
            </label>
            <div style="flex-wrap:wrap">
              <label><input v-model="registeredInAdvance" type="radio" value="1" v-bind:disabled="requestSent">はい</label>
              <span class="space-10"></span>
              <label><input v-model="registeredInAdvance" type="radio" value="0" v-bind:disabled="requestSent">いいえ</label>
              <div class="item-note pl-0" style="width:400px">※PIN/パスワード/指紋/顔等</div>
            </div>
          </div>

          <div class="modal-body-div mt-4">
            <p class="title" style="color: #7957d5; cursor: default" @click="isExpanded = !isExpanded">
              {{ isExpanded ? '▼レスポンス' : '▶レスポンス' }}
            </p>
          </div>

          <b-collapse :open.sync="isExpanded">
            <textarea class="textarea" readonly v-bind:disabled="requestSent" v-bind:value="responseJson"></textarea>
          </b-collapse>
        </section>

        <footer v-if="withFooter" class="modal-footer">
          <slot name="footer">
            <button
              type="button"
              @click="close"
              aria-label="Close dialog"
            >
              閉じる
            </button>
          </slot>
        </footer>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'Dialog',
  props: {
    // ダイアログの表示状態を親から受け取る
    isVisible: {
      type: Boolean,
      default: false
    },
    // backdrop (背景) クリックで閉じるのを許可するかどうか
    canCloseOnBackdrop: {
      type: Boolean,
      default: true
    },
    withFooter: {
      type: Boolean,
      default: false
    },
    submitPath: {
      type: String,
      default: ""
    },
    requestJson: {
      type: String,
      default: ""
    },
    responseJson: {
      type: String,
      default: ""
    }
  },
  data() {
    return {
      vendor: '',
      model: '',
      os: '',
      browser: '',
      registeredInAdvance: '',
      requestSent: false,
      sendError: false,
      isExpanded: false
    }
  },
  watch: {
    // isVisible が true になったら、Esc キーリスナーを設定
    isVisible(newValue) {
      if (newValue) {
        document.addEventListener('keydown', this.handleEscKey);
        this.clearInput();
      } else {
        document.removeEventListener('keydown', this.handleEscKey);
      }
    }
  },
  methods: {
    close() {
      // 親コンポーネントに 'close' イベントを発行
      this.$emit('close');
    },
    closeModal() {
      // backdrop クリックで閉じるのが許可されていれば close を実行
      if (this.canCloseOnBackdrop) {
        this.close();
      }
    },
    clearInput() {
      this.vendor = '';
      this.model = '';
      this.os = '';
      this.browser = '';
      this.registeredInAdvance = '';
      this.requestSent = false;
      this.sendError = false;
    },
    handleEscKey(event) {
      // Esc キー (keyCode 27) が押され、かつダイアログが表示されていれば閉じる
      if (this.isVisible && event.keyCode === 27) {
        this.close();
      }
    },
    confirmAction() {
      const reqBody = {
        request: this.requestJson ? JSON.parse(this.requestJson) : '',
        response: this.responseJson ? JSON.parse(this.responseJson) : '',
        deviceInfo: {
          vendor: this.vendor,
          model: this.model,
          os: this.os,
          browser: this.browser,
          registeredInAdvance: this.registeredInAdvance
        }
      };
      fetch(this.submitPath, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(reqBody)
      })
      .then((response) => {
        this.requestSent = true;
        if (!response.ok) {
          console.log("[ERROR]: ", response);
          this.sendError = true;
        }
      })
    }
  },
  // コンポーネントが破棄される前に、念のためイベントリスナーを削除
  beforeDestroy() {
    document.removeEventListener('keydown', this.handleEscKey);
  }
}
</script>

<style scoped>
/* モーダル背景 */
.modal-backdrop {
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: rgba(0, 0, 0, 0.1); /* 半透明の黒背景 */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* 他の要素の上に表示 */
}

/* モーダル本体 */
.modal {
  background: #FFFFFF;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  max-width: 770px;
  min-width: 300px;
  margin: 10px auto;
}

/* ヘッダー */
.modal-header {
  padding: 15px;
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #eeeeee;
  width: 100%;
}

.modal-header h2 {
  text-align: center;
  font-size: large;
  font-weight: bold;
  width: 100%;
  color: #888;
}

/* 閉じるボタン */
.btn-close {
  border: none;
  font-size: 20px;
  padding: 0 10px;
  cursor: pointer;
  font-weight: bold;
  background: transparent;
}

/* ボディ */
.modal-body {
  position: relative;
  padding: 20px 30px 40px 30px;
  overflow-y: scroll;
  width: 100%
}

.modal-body-div {
  padding: 7px 5px;
}

button.button {
  padding: 4px 8px;
  width: 160px;
  font-size: small;
}

.space-10 {
  display: inline-block;
  width: 10px;
}

.space-20 {
  display: inline-block;
  width: 20px;
}

/* フッター */
.modal-footer {
  border-top: 1px solid #eeeeee;
  padding: 15px;
  display: flex;
  justify-content: flex-end;
}

/* トランジション */
.modal-fade-enter,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

p {
  font-size: 0.9rem;
}

label.item-title {
  font-size: 0.85rem;
  padding-right: 12px;
}
label.w-180 {
  width: 200px;
  display: inline-block;
  text-align: right;
}

input[type="text"] {
  width: 500px;
}

.item-note {
  font-size: 0.75rem;
  padding-left: 200px;
  color: #777;
}

textarea.textarea {
  width: 44rem;
  min-height: 32rem;
  font-size: small;
}

.finish-message {
  font-size: 0.9rem;
  border-radius: 6px;
  padding: 10px;
}

.success-message {
  border: solid 1px #a0d299;
  background-color: #f8fdeb;
}
.failed-message {
  border: solid 1px #c9b077;
  background-color: #fbeed2;
}
.collapse {
  min-height: 480px;
}
</style>
