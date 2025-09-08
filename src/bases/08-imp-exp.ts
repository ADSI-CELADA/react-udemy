import { Hero, heroes, Owner } from "./data/heroes.data"

const getHeroById = (id: number): Hero | undefined => {
    let hero = heroes.find(hero => hero.id === id);

    return hero;
}

console.log(getHeroById(3));

// Tarea

const getHeroesByOwners = (value: Owner): Hero[] | undefined => heroes.filter(hero => hero.owner === value);

console.log(getHeroesByOwners("Marvel"));



