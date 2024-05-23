<template>
    <Header></Header>
    <main class="main-main">
        <div v-if="!wallet.locked">
        </div>
        <div v-else class="cloud">
            <div>
                <input type="password" placeholder="Enter password" v-model="password">
                <button @click="openWallet(wallet.name)">Unlock wallet</button>
            </div>
        </div>
                
            <p class="details-title">Beekeeper Wallet</p>
        <div class="wallet-details" id="wallet-details">
            <div class="details-buttons">
                <button @click="importKeys()">Import key</button>
                <button @click="encryptData()">Encrypt data</button>
                <button @click="decryptData()">Decrypt data</button>
                <button @click="signDocs()">Sign a documents</button>
            </div>
            <div class="details-info">
                <h2>Wallet: {{ wallet.name }}</h2>
                <p>Status: {{ wallet.locked ? 'Zablokowany' : 'Odblokowany' }}</p>
                <router-link to="/" class="details-btn">Back to home</router-link>
                <router-link to="/"><span @click="closeWallet(wallet.name)" class="details-btn">Close wallet</span></router-link>
            </div>
            <div class="keys-space">
                <p>Keys</p>
                <input type="text">
                <div class="keys" v-if="publicKeys.length > 0">
                    <span v-for="(key, index) in publicKeys" :key="index">{{ key }}</span>
                </div>
                <div class="keys" v-else>
                    <span>Brak kluczy</span>
                </div>
            </div>
        </div>
        <div class="import-keys non-active" id="import-keys">
            <div>
                <button @click="defaultClass()" class="back-button"><i class="fa-solid fa-xmark"></i> Back to wallet</button>
                <input type="text" placeholder="Enter key" v-model="key">
                <button @click="importKeyToWallet()">Import key</button>
            </div>
        </div>
        <div class="encrypt-data non-active" id="encrypt-data">
            <div>
                <button @click="defaultClass()" class="back-button"><i class="fa-solid fa-xmark"></i> Back to wallet</button>
                <input type="text" placeholder="Enter data" v-model="data">
                <div class="keys-space">
                    <p>Keys</p>
                    <input type="text">
                    <div class="keys" v-if="publicKeys.length > 0">
                        <span v-for="(key, index) in publicKeys" :key="index">{{ key }}</span>
                    </div>
                    <div class="keys" v-else>
                        <span>Brak kluczy</span>
                    </div>
                </div>
                <button @click="defaultClass()">Encrypt data</button>
            </div>
        </div>
        <div class="decrypt-data non-active" id="decrypt-data">
            <div>
                <button @click="defaultClass()" class="back-button"><i class="fa-solid fa-xmark"></i> Back to wallet</button>
                <input type="text" placeholder="Enter data" v-model="data">
                <div class="keys-space">
                    <p>Keys</p>
                    <input type="text">
                    <div class="keys" v-if="publicKeys.length > 0">
                        <span v-for="(key, index) in publicKeys" :key="index">{{ key }}</span>
                    </div>
                    <div class="keys" v-else>
                        <span>Brak kluczy</span>
                    </div>
                </div>
                <button @click="defaultClass()">Decrypt data</button>
            </div>
        </div>
        <div class="sign-docs non-active" id="sign-docs">
            <div>
                <button @click="defaultClass()" class="back-button"><i class="fa-solid fa-xmark"></i> Back to wallet</button>
                <input type="text" placeholder="Enter key" v-model="key">
                <div class="keys-space">
                    <p>Keys</p>
                    <input type="text">
                    <div class="keys" v-if="publicKeys.length > 0">
                        <span v-for="(key, index) in publicKeys" :key="index">{{ key }}</span>
                    </div>
                    <div class="keys" v-else>
                        <span>Brak kluczy</span>
                    </div>
                </div>
                <button @click="defaultClass()">Sign the documents</button>
            </div>
        </div>
    </main>
    
    </template>
    
    <script>
    import Header from '../components/header.vue'
    export default {
    data(){
    return{
    key: null,
    wallet: [],
    password: '',
    publicKeys: [],
    locked: true,
    privateKey: ''
    }
    },
    created(){
        const walletName = this.$route.params.walletName
        this.getWalletByName(walletName)
        .then(
            wallet => {
                this.wallet = wallet
            }
        )
    },
    components: {
    Header
    },
    methods: {
        async getWalletByName(walletName){
            const wallet = this.$beekeeper.openWallet(walletName)
            return {
                name: wallet.name,
                locked: wallet.unlocked == undefined ? true : false
            }

        },
        async openWallet(walletName) {
            const wallet = this.$beekeeper.openWallet(walletName)
            try {
                await wallet.unlock(this.password);
                if(wallet.unlocked !== undefined){
                    this.wallet = {
                        name: wallet.name,
                        locked: false
                    }
                }
                return wallet.unlocked;
            } catch (error) {
                console.error('Błąd podczas odblokowywania portfela:', error);
                return false;
            }
        },
        async closeWallet(walletName) {
            const wallet = this.$beekeeper.openWallet(walletName)
            try {
                wallet.close()
            }
            catch(error){
                console.error(error);
            }
        },
        async getKeys(){
            const session = this.$beekeeper
            if(!this.wallet.locked){
                const walletObject = session.openWallet(this.wallet.name).unlock(this.$password)
                const keys = await walletObject.getPublicKeys()
                console.log(keys)
            }
        },
        async importKeyToWallet(){
            const session = this.$beekeeper
            if(!this.wallet.locked){
                const walletObject = session.openWallet(this.wallet.name).unlock(this.$password)
                walletObject.importKey(this.key)
                console.log(keys)
            }
        },
        importKeys() {
            var wallet_details = document.getElementById('wallet-details');
            var import_keys = document.getElementById('import-keys');
            wallet_details.classList.add('non-active');
            import_keys.classList.remove('non-active');
        },
        encryptData() {
            var wallet_details = document.getElementById('wallet-details');
            var encrypt_data = document.getElementById('encrypt-data');
            wallet_details.classList.add('non-active');
            encrypt_data.classList.remove('non-active');
        },
        decryptData() {
            var wallet_details = document.getElementById('wallet-details');
            var decrypt_data = document.getElementById('decrypt-data');
            wallet_details.classList.add('non-active');
            decrypt_data.classList.remove('non-active');
        },
        signDocs() {
            var wallet_details = document.getElementById('wallet-details');
            var sing_docs = document.getElementById('sign-docs');
            wallet_details.classList.add('non-active');
            sing_docs.classList.remove('non-active');
        },
        defaultClass() {
            var wallet_details = document.getElementById('wallet-details');
            var import_keys = document.getElementById('import-keys');
            var encrypt_data = document.getElementById('encrypt-data');
            var decrypt_data = document.getElementById('decrypt-data');
            var sing_docs = document.getElementById('sign-docs');

            wallet_details.classList.remove('non-active');
            import_keys.classList.add('non-active');
            encrypt_data.classList.add('non-active');
            decrypt_data.classList.add('non-active');
            sing_docs.classList.add('non-active');
        }
    },
    props: {
    key: {
        type: String,
        required: true
    },
    walletName: {
    type: String,
    // required: true
    },
    locked: {
    type: Boolean,
    required: true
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
    width: 60%;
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
    width: 35%;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    gap: 5%;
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
    width: 80%;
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