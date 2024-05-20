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
        <div class="wallet-details">
            <div class="details-buttons">
                <span class="details-btn">Import key</span>
                <span class="details-btn">Delete key</span>
                <span class="details-btn">Encrypt data</span>
                <span class="details-btn">Decrypt data</span>
                <span class="details-btn">Sign the document</span>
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
                <div class="keys">
                    <span v-for="key in publicKeys">{{ key }}</span>
                </div>
            </div>
        </div>
    </main>
    
    </template>
    
    <script>
    import Header from '../components/header.vue'
    export default {
    data(){
    return{
    wallet: [],
    password: '',
    publicKeys: [],
    locked: true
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
                await wallet.unlock(this.password); // Spróbuj odblokować portfel
                if(wallet.unlocked !== undefined){
                    this.wallet = {
                        name: wallet.name,
                        locked: false
                    }
                }
                return wallet.unlocked;
            } catch (error) {
                console.error('Błąd podczas odblokowywania portfela:', error);
                return false; // Zwróć false, jeśli wystąpił błąd podczas odblokowywania portfela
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
        //TODO dokonczyc ta funkjce
        async getKeys(walletName){
            const session = this.$beekeeper
            const keys = session.openWallet(walletName).getPublicKeys()
            this.publicKeys = keys
        }
    },
    props: {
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
    
    .cloud input {
        outline: none;
    border: none;
    width: 320px;
    padding: 15px 20px;
    background: rgb(48,48,48);
background: linear-gradient(90deg, rgba(48,48,48,1) 0%, rgba(51,51,51,1) 100%); 
    color: whitesmoke;
    font-size: 20px;
    }

    .cloud button {
        width: 320px;
    padding: 15px 20px;
    background: rgb(37, 37, 37);
    color: whitesmoke;
    font-size: 20px;
    font-weight: 600;
    border: none;
    transition: .2s ease-in-out;
    }

    .cloud button:hover {
        background: rgb(31, 31, 31);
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
    
    .details-buttons .details-btn {
    font-size: 16px;
    transition: 0.2s ease-in-out;
    }
    
    .details-buttons .details-btn:hover {
    padding-left: 10px;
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
        .cloud > div {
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
    }
    </style>