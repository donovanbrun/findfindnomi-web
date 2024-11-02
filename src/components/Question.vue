<template>
    <div :class="used ? 'used' : 'not-used'" @click="onClick">
        {{ used ? answer : question.question }}
    </div>
</template>

<script setup>
import { defineProps, ref, watch } from 'vue';
import { getAnswer } from '../services/fruit.service';

const props = defineProps({
    question: {
        type: Object,
        required: true
    },
    fruitId: {
        type: Number,
        required: true
    },
    reduceScore: {
        type: Function,
        required: true
    }
});

const question = ref(props.question);
const answer = ref("Unknown");
const used = ref(false);

watch(() => props.question, (newValue) => {
    question.value = newValue;
    used.value = false;
});

const onClick = () => {
    if (used.value) return;

    getAnswer(question.value.id, props.fruitId).then((res) => {
        answer.value = res.answer.length > 0 ? res.answer : "Unknown";
        used.value = true;
    });

    props.reduceScore(question.value.level * 50);
}
</script>

<style scoped>
div {
    padding: 1rem;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: #062224;
    border-radius: 2rem;
    cursor: pointer;
    text-align: center;
    width: 400px;
}

.used {
    border: 1px solid #F1C231;
}

.not-used {
    border: 1px solid #4E75F1;
}
</style>