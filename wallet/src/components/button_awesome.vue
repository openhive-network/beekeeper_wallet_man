<template>
    <button>{{msg}}<i :class="className "></i></button>
</template>

<script>
    export default {
        name: 'Button',
        props: {
            msg: String,
            className: String
        }
    }
</script>

<style>
    i {
        padding-top: 2px;
    }
</style>