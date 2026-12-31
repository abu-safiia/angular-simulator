export {};

interface IUser {
    id: number;
    name: string;
    email: string;
    age?: number;
}
interface IStudent extends IUser {
    group: string;
    course: number;
}
type TextFormat = 'прописная' | 'строчная' | 'заглавная'


const user1: IUser = { id: 1, name: 'Анна', email: 'anna@mail.ru', age: 20 };
const user2: IUser = { id: 2, name: 'Иван', email: 'ivan@mail.ru' };
const student: IStudent = {
    id: 1,
    name: 'Анна',
    email: 'anna@mail.ru',
    group: 'ГП-111',
    course: 2,
};
let uploadStatus: 'загрузка' | 'успех' | 'ошибка';
uploadStatus = 'успех';
let textFormat: 'прописная' | 'строчная' | 'заглавная';
textFormat = 'строчная';
const users: IUser[] = [
    { id: 1, name: 'Анна', email: 'anna@mail.ru', age: 20 },
    { id: 2, name: 'Иван', email: 'ivan@mail.ru', age: 17 },
    { id: 3, name: 'Мария', email: 'maria@mail.ru', age: 45},
    { id: 4, name: 'Пётр', email: 'petr@mail.ru', age: 25 },
];
const adults: IUser[] = users.filter((user: IUser) => user.age === 45);


function sum(a: number, b: number): number {
    return a + b;
}
function formatText (text: string, format: TextFormat): string {
    if (format === 'прописная') {
        return text.toUpperCase()
    } else if (
        format === 'строчная') {
        return text.toLowerCase()
    } else {
        return text[0].toUpperCase() + text.slice(1).toLowerCase();
    }
}

console.log(adults);
console.log(user1, user2);
console.log(student);
console.log(uploadStatus);
console.log(textFormat);
console.log(formatText("аНгУЛЯР", "прописная"));
console.log(formatText("аНгУЛЯР", "строчная"));
console.log(formatText("аНгУЛЯР", "заглавная"));
console.log(sum(1, 5));
