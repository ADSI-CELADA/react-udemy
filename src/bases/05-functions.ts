function greet(name: string): string {
    return `Hola ${name}`;
}

const greet2 = (name: string): string => `Hola ${name}`;

const message = greet("Santiago");
const message2 = greet2("Santiago 2");

console.log(message);
console.log(message2);

interface User {
    uid: string;
    username: string;
}

function getUser(): User {
    return {
        uid: "AWE-123",
        username: "Test"
    }
};

const getUser2 = (): User => ({
    uid: "AWE-123",
    username: "Test"
});

const user = getUser();
const user2 = getUser2();

console.log(user, user2);

