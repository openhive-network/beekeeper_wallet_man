<template>
  <Header></Header>
  <main class="main-main">
    <div v-if="!wallet.locked">
    </div>

    <div v-else class="cloud">
      <div>
        <input type="password" placeholder="Enter password" v-model="password" />
        <button @click="openWallet(wallet.name)">Unlock wallet</button>
      </div>
    </div>

    <p class="details-title">Beekeeper Wallet</p>

    <div class="wallet-details" id="wallet-details">
      <div class="details-buttons">
        <button @click="activeSection('import-keys')">Import key</button>
        <button @click="activeSection('encrypt-data')">Encrypt data</button>
        <button @click="activeSection('decrypt-data')">Decrypt data</button>
        <button @click="activeSection('sign-docs')">Sign documents</button>
      </div>

      <div class="details-info">
        <h2>Wallet: {{ wallet.name }}</h2>
        <p>Status: {{ wallet.locked ? 'Zablokowany' : 'Odblokowany' }}</p>
        <router-link to="/" class="details-btn">Back to home</router-link>
        <router-link to="/"><span @click="closeWallet(wallet.name)" class="details-btn">Close wallet</span></router-link>
      </div>

      <div class="keys-space">
        <p>Keys</p>
        <input type="text" v-model="searchKey" placeholder="Search key" />
        <div class="keys">
          <span v-for="(key, index) in wallet.publicKeys" :key="index">
            <p>{{ key }}</p>
            <i class="fa-solid fa-trash" @click="openDeleteModal(key)"></i>
          </span>
        </div>
      </div>
    </div>

    <div class="import-keys non-active" id="import-keys">
      <div>
        <button @click="defaultClass()" class="back-button">
          <i class="fa-solid fa-xmark"></i> Back to wallet
        </button>
        <input type="text" placeholder="Enter key" v-model="inputKey" />
        <button @click="importKeyToWallet(wallet.name)">Import key</button>
      </div>
    </div>

    <div class="encrypt-data non-active" id="encrypt-data">
      <div>
        <button @click="defaultClass()" class="back-button">
          <i class="fa-solid fa-xmark"></i> Back to wallet
        </button>
        <input type="text" placeholder="Enter data" v-model="dataToEncrypt" />
        <p>Keys</p>
        <select name="keys-select" id="keys-select" v-model="selectedKeyEncrypt">
          <option disabled value="">Select key</option>
          <option v-for="(key, index) in wallet.publicKeys" :value="key">{{ key }}</option>
        </select>
        <button @click="encryptData(wallet.name)">Encrypt data</button>
        <p class="resultData">Encrypted data: {{ encryptedData }}</p>
      </div>
    </div>

    <div class="decrypt-data non-active" id="decrypt-data">
      <div>
        <button @click="defaultClass()" class="back-button">
          <i class="fa-solid fa-xmark"></i> Back to wallet
        </button>
        <input type="text" placeholder="Enter data" v-model="dataToDecrypt" />
        <p>Keys</p>
        <select name="keys-select" id="keys-select" v-model="selectedKeyDecrypt">
          <option disabled value="">Select key</option>
          <option v-for="(key, index) in wallet.publicKeys" :value="key">{{ key }}</option>
        </select>
        <button @click="decryptData(wallet.name)">Decrypt data</button>
        <p class="resultData">Decrypted data: {{ decryptedData }}</p>
      </div>
    </div>

    <div class="sign-docs non-active" id="sign-docs">
      <div>
        <button @click="defaultClass()" class="back-button">
          <i class="fa-solid fa-xmark"></i> Back to wallet
        </button>
        <input type="text" placeholder="Enter data to generate signature" v-model="dataToSig" />
        <p>Keys</p>
        <select name="keys-select" id="keys-select" v-model="selectedKeyToSign">
          <option disabled value="">Select key</option>
          <option v-for="(key, index) in wallet.publicKeys" :value="key">{{ key }}</option>
        </select>
        <button @click="signData(wallet.name)">Sign the documents</button>
        <p class="resultData">Signature: {{ signature }}</p>
      </div>
    </div>

    <div v-if="showDeleteModal" class="modal">
      <div class="modal-content">
        <span class="close" @click="showDeleteModal = false">&times;</span>
        <p>Enter password to delete the key</p>
        <input type="password" v-model="passwordToDelete" placeholder="Password" />
        <button @click="confirmDeleteKey">Confirm</button>
      </div>
    </div>
  </main>
</template>

<script>
import Header from '../components/header.vue'

export default {
  data() {
    return {
      wallet: {},
      password: '',
      encryptedData: '',
      decryptedData: '',
      signature: '',
      showDeleteModal: false,
      keyToDelete: null,
      searchKey: '',
      selectedKeyEncrypt: '',
      selectedKeyDecrypt: '',
      selectedKeyToSign: '',
      dataToEncrypt: '',
      dataToDecrypt: '',
      dataToSig: '',
      passwordToDelete: ''
    }
  },
  created() {
    const walletName = this.$route.params.walletName
    this.getWalletByName(walletName).then(wallet => {
      this.wallet = wallet
    })
  },
  components: {
    Header
  },
  methods: {
    openDeleteModal(key) {
      this.keyToDelete = key
      this.showDeleteModal = true
    },

    async openWallet(walletName) {
      const wallet = this.$beekeeper.openWallet(walletName)
      try {
        await wallet.unlock(this.password)
        if (wallet.unlocked !== undefined) {
          const keys = wallet.unlocked.getPublicKeys()
          const newWallet = {
            name: wallet.name,
            locked: false,
            publicKeys: keys
          }
          this.wallet = newWallet
        }
      } catch (error) {
        console.error('Error unlocking wallet:', error)
      }
    },

    async getWalletByName(walletName) {
      const wallet = this.$beekeeper.openWallet(walletName)
      let keys = []

      try {
        if (wallet.unlocked) {
          keys = wallet.unlocked.getPublicKeys()
        }
      } catch (error) {
        console.error('Error retrieving wallet:', error)
      }

      return {
        name: wallet.name,
        locked: wallet.unlocked === undefined,
        publicKeys: keys
      }
    },

    async closeWallet(walletName) {
      const wallet = this.$beekeeper.openWallet(walletName)
      try {
        wallet.close()
        this.wallet = { name: wallet.name, locked: true, publicKeys: [] }
      } catch (error) {
        console.error('Error closing wallet:', error)
      }
    },

    async importKeyToWallet(walletName) {
      const wallet = this.$beekeeper.openWallet(walletName)
      if (wallet.unlocked) {
        try {
          await wallet.unlocked.importKey(this.inputKey)
          this.defaultClass()
          this.wallet.publicKeys = wallet.unlocked.getPublicKeys()
        } catch (error) {
          console.error('Error importing key:', error)
        }
      }
    },

    async encryptData(walletName) {
      try {
        const wallet = this.$beekeeper.openWallet(walletName)
        const data = wallet.unlocked.encryptData(this.dataToEncrypt, this.selectedKeyEncrypt)
        this.encryptedData = data
      } catch (error) {
        console.error('Error encrypting data:', error)
      }
    },

    async decryptData(walletName) {
      try {
        const wallet = this.$beekeeper.openWallet(walletName)
        const data = wallet.unlocked.decryptData(this.dataToDecrypt, this.selectedKeyDecrypt)
        this.decryptedData = data
      } catch (error) {
        console.error('Error decrypting data:', error)
      }
    },

    async signData(walletName) {
      try {
        const wallet = this.$beekeeper.openWallet(walletName)
        const data = wallet.unlocked.signDigest(this.selectedKeyToSign, this.dataToSig)
        this.signature = data
      } catch (error) {
        console.error('Error signing data:', error)
      }
    },

    async confirmDeleteKey() {
      const wallet = this.$beekeeper.openWallet(this.wallet.name)
      try {
        await wallet.unlocked.removeKey(this.passwordToDelete, this.keyToDelete)
        this.wallet.publicKeys = this.wallet.publicKeys.filter(key => key !== this.keyToDelete)
        this.showDeleteModal = false
      } catch (error) {
        console.error('Error deleting key:', error)
      }
    },

    activeSection(section) {
      document.getElementById('wallet-details').classList.add('non-active')
      document.getElementById(section).classList.remove('non-active')
    },

    defaultClass() {
      document.getElementById('wallet-details').classList.remove('non-active')
      document.getElementById('import-keys').classList.add('non-active')
      document.getElementById('encrypt-data').classList.add('non-active')
      document.getElementById('decrypt-data').classList.add('non-active')
      document.getElementById('sign-docs').classList.add('non-active')
    },

    searchKey(){
      this.wallet.publicKeys = this.wallet.publicKeys.filter(key => key.includes(this.searchKey))
    }
  }
}
</script>

  
<style>
  .cloud {
      width: 100vw;
      height: 88vh;
      position: absolute;
      backdrop-filter: blur(20px);
      display: flex;
      justify-content: center;
      align-items: center;
  }
  
  .cloud > div {
      box-shadow: -10px 0 80px rgb(17, 17, 17);
  }
  
  .main-main>div>div>input, .main-main>div>div>div>input {
      outline: none;
      border: none;
      width: 320px;
      padding: 15px 20px;
      background: rgb(48,48,48);
      background: linear-gradient(90deg, rgba(48,48,48,1) 0%, rgba(51,51,51,1) 100%); 
      color: whitesmoke;
      font-size: 20px;
  }

  .main-main>div>div>button {
      width: 320px;
      padding: 15px 20px;
      background: rgb(66, 66, 66);
      color: whitesmoke;
      font-size: 20px;
      font-weight: 600;
      border: none;
      transition: .2s ease-in-out;
      cursor: pointer;
  }

  .back-button {
      background: none !important;
      width: max-content !important; 
      font-weight: 400 !important;
      font-size: 15px !important;
  }

  .details-title {
      color: rgba(255, 255, 255, 0.384) !important;
      font-size: 15px !important;
      font-weight: 600 !important;
  }
  
  .wallet-details {
      width: 80vw;
      display: flex;
      flex-direction: row;
      justify-content: center;
  }

  .details-buttons {
      width: 25%;
      display: flex;
      flex-direction: column;
      gap: 50px;
      background: rgb(48,48,48);
      background: linear-gradient(90deg, rgba(48,48,48,1) 0%, rgba(51,51,51,1) 100%); 
      padding: 50px;
  }
  
  .details-info {
      width: 40%;
      display: flex;
      flex-direction: column;
      gap: 50px;
      background: rgb(73,73,73);
      background: linear-gradient(90deg, rgba(73,73,73,1) 0%, rgba(70,70,70,1) 100%); 
      padding: 50px;
  }

  .keys-space {
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      align-items: center;
      gap: 2vh;
      background: rgb(28,28,28);
      background: linear-gradient(90deg, rgba(28,28,28,1) 0%, rgba(29,29,29,1) 100%); 
      padding: 50px;
  }
  
  .details-buttons > button {
      width: max-content !important;
      background: none !important;
      text-align: left;
      font-size: 16px;
      transition: 0.2s ease-in-out;
      padding: 0 !important;
  }
  
  .details-buttons > button:hover {
      padding-left: 10px !important;
  }
  
  .details-btn {
      color: rgba(255, 255, 255, 0.671);
      font-size: 18px;
      font-weight: 500;
      text-decoration: none;
  }
  
  .wallet-details h2 {
      margin: 0;
      color: whitesmoke;
  }
  
  .wallet-details p {
      margin: 0;
      color: rgb(221, 221, 221);
  }

  .keys-space input {
      outline: none;
      border: none;
      font-weight: 600;
      width: 80%;
      padding: 10px 15px;
      background: rgb(48,48,48);
      background: linear-gradient(90deg, rgba(48,48,48,1) 0%, rgba(51,51,51,1) 100%); 
      color: whitesmoke;
      font-size: 20px;
  }
  
  .keys {
      height: 200px;
      display: flex;
      flex-direction: column;
      overflow: scroll;
      -webkit-overflow-scrolling: touch;
  }
  
  .keys span {
      color: rgb(204, 204, 204);
      background-color: rgb(39, 39, 39);
      padding: 20px;
      font-weight: 600;
      display: flex;
      flex-direction: row;
      gap: 2vw;
      transition: ease-in-out .5s;
  }

  .keys span i:hover {
      color: red;
      cursor: pointer;
      transform: scale(1.1);
  }
  
  .keys span:nth-child(even) {
      background-color: rgb(44, 44, 44);
  }

  .import-keys div {
      display: flex;
  }

  .encrypt-data div {
      color: whitesmoke;
      width: max-content;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
  }

  .decrypt-data div {
      color: whitesmoke;
      width: max-content;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
  }

  .sign-docs div {
      color: whitesmoke;
      width: max-content;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 20px;
  }

  .non-active {
      display: none;
  }

  .modal {
  display: flex;
  position: fixed;
  z-index: 1;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  overflow: auto;
  background-color: rgba(0,0,0,0.4);
  justify-content: center;
  align-items: center;
}

  .modal-content {
      background-color: #fefefe;
      padding: 20px;
      border: 1px solid #888;
      display: flex;
      flex-direction: column;
      justify-content: center;
  }

  .close {
      color: #aaa;
      float: right;
      font-size: 28px;
      font-weight: bold;
  }

  .close:hover,
  .close:focus {
      color: black;
      text-decoration: none;
      cursor: pointer;
  }

  .modal input {
      width: 80%;
      padding: 10px;
      margin: 10px 0;
  }

  .modal button {
      padding: 10px 20px;
      background-color: #4CAF50;
      color: white;
      border: none;
      cursor: pointer;
  }

  .modal button:hover {
      background-color: #45a049;
  }

  select, option{
      background-color: #333;
      color: #ddd;
      display: flex;
      justify-content: center;
      align-items: center;
      text-align: center;
  }
  @media (max-width: 650px) {
      .cloud {
          width: 100vw;
          top: 12vh;
          bottom: 0;
          height: max-content;
          padding: 50vh 0 50vh 0;
          display: flex;
          justify-content: center;
          align-items: center;
      }
      .cloud > div, .import-keys div {
          display: flex;
          flex-direction: column;
      }
      .wallet-details {
          width: 90%;
          display: flex;
          flex-direction: column;
          justify-content: center;
      }
      .wallet-details > div {
          width: 100%;
      }
      .non-active {
          display: none;
      }
  }
</style>