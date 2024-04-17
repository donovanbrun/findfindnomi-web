<script setup lang="ts">
import Question from './components/Question.vue';
import { onMounted, ref } from 'vue';
import { getQuestions, getRandomFruit, getGuess, searchUsers } from './services/fruit.service';

const fruit = ref();
const guess = ref("");
const questions = ref<[]>([]);
const users = ref<[]>([]);
const answers = ref<[]>([]);
const answerImage = ref("");
const score = ref(1000);

const reduceScore = (value: number) => {
    if (score.value - value > 0)
        score.value -= value;
    else
        score.value = 0;
};

const showModal = ref(false);

const init = () => {
    getRandomFruit().then((f: any) => {
        fruit.value = f;
    });

    getQuestions().then((q: any) => {
        questions.value = q;
    });

    guess.value = "";
    showModal.value = false;
    score.value = 1000;
};

onMounted(() => {
    init();
});

const onChange = (e: Event) => {
    const name = (e.target as HTMLInputElement).value;
    searchUsers(name).then((res: any) => {
        users.value = res;
        if (res.length > 0) {
            showOptions.value = true;
        }
    });
};

const showOptions = ref(false);
const selectedUser = ref("");
const selectOption = () => {
    guess.value = selectedUser.value;
    showOptions.value = false;
    selectedUser.value = "";
}

const onSubmit = () => {
    getGuess(fruit?.value?.id, guess.value).then((res: any) => {
        if (res.correct) {
            showModal.value = true;
            answers.value = res.users;

            const url = res.image;
            const regex = /^(.*?\.png).*$/;
            const match = url.match(regex);
            answerImage.value = match ? match[1] : null;
        } else {
            alert("Wrong answer!");
            if (score.value - 100 > 0)
                score.value -= 100;
            else
                score.value = 0;
        }
    });
};
</script>

<template>
    <div class="modal-zone" v-if="showModal">
        <div class="modal">
            <h2>Correct answer!</h2>
            <p>{{ answers.join(", ") }}</p>
            <p>Score : {{ score }}</p>
            <img :src="answerImage" alt="Answer image" height="360" />
            <button @click="init">Next</button>
        </div>
    </div>
    <header>
        <h1>Which One Piece character has/had this devil fruit ?</h1>
    </header>
    <div class="game">
        <div class="fruit-zone">
            <img src="https://ih0.redbubble.net/image.1680164821.7719/raf,360x360,075,t,fafafa:ca443f4786.jpg"
                alt="Devil Fruit Logo" width="360" height="360" />
            <h2 class="fruit">{{ fruit?.name }}</h2>
            <div class="guess-zone">
                <div class="search-zone">
                    <input class="guess" v-model="guess" placeholder="Write your answer" @input="onChange"></input>
                    <select v-if="showOptions" v-model="selectedUser" @change="selectOption">
                        <option v-for="option in users" :key="option" :value="option">{{ option }}
                        </option>
                    </select>
                </div>
                <button @click="onSubmit">Submit</button>
            </div>
        </div>
        <div class="questions-zone">
            <Question v-for="(question, index) in questions" :key="index" :question="question" :fruitId="fruit?.id"
                :reduceScore="reduceScore">
            </Question>
        </div>
    </div>
</template>

<style scoped>
.modal-zone {
    z-index: 1000;
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
}

.modal {
    background-color: #042D30;
    padding: 2rem;
    border-radius: 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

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
    height: fit-content;
}

select,
option {
    background-color: #042D30;
    color: #4AA97E;
    border-radius: 1rem;
    padding: 0.5rem 1rem;
}

.search-zone {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}

.guess-zone {
    display: flex;
    gap: 1rem;
}
</style>
