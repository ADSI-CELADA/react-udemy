const person = {
    name: 'Tony',
    age : 45,
    key : 'IronMan'
}

const { name, age, key } = person;

console.log({name, age, key});

interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: string;
}

const useContext = ({name, age, key, rank}: Hero) => {
    return {
        keyName : key,
        user: {
            name,
            age
        },
        rank
    }
};

const {keyName, rank, user : { name : ironName, age : ages}} = useContext(person);

console.log({keyName, rank, ironName, ages});

