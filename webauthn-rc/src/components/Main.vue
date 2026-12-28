<template>
  <div class="custom-tabs-wrapper">
    <nav class="tabs-header-area">
      <div class="overlapping-text mx-3" @click="selectedTab = null">
        WebAuthn レスポンスチェッカー
      </div>
      <div class="tabs-spacer"></div>
      <ul class="tabs-list">
        <li
          v-for="(tab, index) in tabs"
          :key="index"
          :class="{'is-active': selectedTab === index}"
          @click="selectedTab = index"
        >
          <a>{{ tab.label }}</a>
        </li>
      </ul>
      <div class="tabs-spacer"></div>
    </nav>
    <b-tabs v-model="selectedTab" class="is-hidden-header" v-if="selectedTab != null">
      <b-tab-item>
        <Create />
      </b-tab-item>
      <b-tab-item>
        <Get :active="selectedTab === 1" />
      </b-tab-item>
    </b-tabs>
    <div class="top-description" v-if="selectedTab === null">
       こちらはWebAuthnレスポンスチェッカーです。
       WebAuthn仕様に準拠した認証器のレスポンスを確認することができます。
       <br><br>
       操作方法については、<a href="/tool/webauthn_rc/" target="_blank">WebAuthnレスポンスチェッカー操作マニュアル</a>を参照ください。
    </div>
  </div>
</template>

<script>
import Create from "./Create.vue";
import Get from "./Get.vue";

export default {
  name: "app",
  components: {
    Create,
    Get,
  },
  data() {
    return {
      selectedTab: null,
      tabs: [
        { label: "登録" },
        { label: "認証" },
      ]
    }
  }
};
</script>

<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>
  .custom-tabs-wrapper ::v-deep .tabs {
    display: none;
  }
  .tabs-header-area {
    display: flex;
    justify-content: flex-start;
    align-items: flex-end;
    flex-direction: row;
    align-items: center;
    border-bottom: solid 1px #dbdbdb;
    position: relative;
    padding: 0.4rem 0 0 2rem;
  }
  .tabs-spaacer {
    width: 100px;
    flex-grow: 1;
  }
  .tabs-list {
    display: flex;
    flex-grow: 1;
    list-style: none;
    margin-left: 400px;
    margin-right: auto;
    flex-shrink: 0;
  }
  .tabs-list li {
    border-bottom: 3px solid transparent;
  }
  .tabs-list li.is-active {
    border-bottom-color: #7957d5;
  }
  .tabs-list li a {
    display: block;
    padding: 0.5em 1em;
    color: #7957d5;
    min-width: 100px;
    display: inline-block;
    text-align: center;
  }
  .overlapping-text {
    position: absolute;
    font-weight: bold;
    font-size: x-large;
    color: #7957d5;
    cursor: pointer;
  }
  .top-description {
    padding: 2rem 4rem;
  }
  @media screen and (max-width: 1000px){
    .tabs-header-area {
      flex-direction: column;
      align-items: center;
    }
    .tabs-list {
      flex-grow: 0;
      justify-content: center;
    }
    .tabs-spaacer {
      flex-grow: 0;
      width: 0;
    }
    .overlapping-text {
      position: relative;
    }
  }
</style>
<style>
html[lang="ja"] {
  font-family: "Noto Sans JP", "Hiragino Kaku Gothic ProN", Meiryo, sans-serif;
}

.response-json-text textarea.textarea {
  min-height: 30rem;
  max-height: unset;
}
.is-size-9 {
  font-size: 0.9rem;
}
</style>