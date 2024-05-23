import beekeeperFactory from '@hive/beekeeper'

const generateRandomSalt = (saltLength: number): string => {
    const buffer = new Uint8Array(saltLength)
    window.crypto.getRandomValues(buffer)
    return Array.from(buffer, byte => 
        ('0' + (byte & 0xFF)
        .toString(16))
        .slice(-2)
    )
    .join('')
}

export const createBeekeeper = async () => {
    try {
        const beekeeper = await beekeeperFactory();
        const session = await beekeeper.createSession(generateRandomSalt(16));
        // beekeeper.delete()
        return session;
        
    }
    catch(error){
        console.error('Error: ', error);
        throw error;
    }
}


