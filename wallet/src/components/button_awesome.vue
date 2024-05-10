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