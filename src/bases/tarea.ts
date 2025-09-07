const useState = (value: string) => [value, (newValue: string) => console.log(newValue)] as const;

const [name, setName] = useState("Goku");
console.log(name);
setName("Vegeta");
