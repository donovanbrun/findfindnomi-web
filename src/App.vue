<script setup lang="ts">
import Question from './components/Question.vue';
import { onMounted, ref } from 'vue';
import { getQuestions, getRandomFruit, getGuess } from './services/fruit.service';

const fruit = ref();
const guess = ref("");
const questions = ref<[]>([]);

const init = () => {
    getRandomFruit().then((f: any) => {
        fruit.value = f;
    });

    getQuestions().then((q: any) => {
        questions.value = q;
    });

    // reset questions
    questions.value.forEach((q: any) => {
        q.used = false;
    });

    guess.value = "";
};

onMounted(() => {
    init();
});

const onSubmit = () => {
    getGuess(fruit?.value?.id, guess.value).then((res: any) => {
        if (res.correct) {
            alert("Correct answer!");
            init();
        } else {
            alert("Wrong answer!");
        }
    });
};
</script>

<template>
    <header>
        <h1>Which One Piece character has/had this devil fruit ?</h1>
    </header>
    <div class="game">
        <div class="fruit-zone">
            <img src="https://ih0.redbubble.net/image.1680164821.7719/raf,360x360,075,t,fafafa:ca443f4786.jpg"
                alt="Devil Fruit Logo" width="360" height="360" />
            <h2 class="fruit">{{ fruit?.name }}</h2>
            <div>
                <input class="guess" v-model="guess" placeholder="Write your answer"></input>
                <button @click="onSubmit">Submit</button>
            </div>
        </div>
        <div class="questions-zone">
            <Question v-for="(question, index) in questions" :key="index" :question="question" :fruitId="fruit?.id">
            </Question>
        </div>
    </div>
</template>

<style scoped>
header {
    height: 10vh;
    text-align: center;
    padding: 1rem;
}

.game {
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    height: 90vh;
    gap: 2rem;
}

@media (max-width: 768px) {
    .game {
        flex-direction: column;
        height: fit-content;
    }
}

.fruit-zone {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2rem;
}

img {
    border-radius: 4rem;
}

.questions-zone {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    background-color: #042D30;
    padding: 3rem 2rem;
    border-radius: 3rem;
}

.guess {
    border: 1px solid #4AA97E;
    background-color: #042D30;
    border-radius: 1rem;
    padding: 0.5rem 1rem;
}

button {
    border: 1px solid #4AA97E;
    background-color: #042D30;
    border-radius: 1rem;
    padding: 0.5rem 1rem;
    cursor: pointer;
}
</style>
