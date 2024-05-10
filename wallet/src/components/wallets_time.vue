<template>
    <p>Wallets remaining time {{min}}:{{sec}}</p>
</template>

<script>
    export default {
        name: 'RemainingTime',
        props: {
            min: Number,
            sec: Number
        }
    }
</script>