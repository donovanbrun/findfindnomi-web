import axios from "axios";

const url = import.meta.env.VITE_APP_API_URL || "http://localhost:3000/";

export const getRandomFruit = async () => {
    const res = await axios.get(url + "random");
    return res.data;
};

export const getQuestions = async () => {
    const res = await axios.get(url + "questions");
    return res.data;
}

export const getAnswer = async (question: string, fruitId: number) => {
    const res = await axios.get(`${url}answer?question=${question}&fruitId=${fruitId}`);
    return res.data;
}

export const getGuess = async (fruitId: number, guess: string) => {
    const res = await axios.get(`${url}guess?fruitId=${fruitId}&guess=${guess}`);
    return res.data;
}

export const searchUsers = async (name: string) => {
    const res = await axios.get(`${url}search?name=${name}`);
    return res.data;
}