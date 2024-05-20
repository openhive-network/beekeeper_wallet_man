import {createBeekeeper} from './beekeeperSession'

export async function fetchWalletsData(){
    try {
        const beekeeperSession = await createBeekeeper()
        const walletsData = await beekeeperSession.listWallets()
        return walletsData
    }
    catch(error){
        throw error
        return []
    }
}
