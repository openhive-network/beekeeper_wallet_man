import { useRouter } from 'vue-router';
import { createBeekeeper } from './beekeeperSession'

export async function createWallet(walletName: string, walletPassword: string) {
  try {
    const beekeeperSession = await createBeekeeper()
    const { wallet } = await beekeeperSession.createWallet(walletName, walletPassword);
    alert("Utworzono portfel: " + walletName)
    console.log(beekeeperSession.listWallets())
  } catch (error) {
    throw error
  }
}