import Character from './js/character.js';
import Team from './js/team.js';

const team = new Team();
const member1 = new Character('Ольга');
const member2 = new Character('Сергей');

team.add(member1);
team.add(member2);

try {
    team.add(member1); // Попробуем добавить того же персонажа
} catch (error) {
    console.error(error.message);
}

team.addAll({ name: 'Светлана'}, { name: 'Игорь'})

const membersArray = team.toArray();
console.log(membersArray);