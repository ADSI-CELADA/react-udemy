const characterName = ["Goku", "Vegeta", "Trunks"];

const [, , p3] = characterName;

console.log({p3});

const returnArrayFn = () => {
    return ['ABC', 123] as const;
}

const [letters, numbers] = returnArrayFn();

console.log(letters + 100);
console.log(numbers);


