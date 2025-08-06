import Character from '../character.js';
import Team from '../team.js';
import { describe, test, expect, beforeEach } from '@jest/globals';

describe('Тестируется класс Team', () => {
    let team;

    beforeEach(() => {
        team = new Team();
    });

    test('Добавляем member в team', () => {
        const member = new Character('Ольга');
        team.add(member);
        expect(team.toArray()).toEqual([member]);
    });

    test('Добавляем несколько members в team', () => {
        const member1 = new Character('Ольга');
        const member2 = new Character('Сергей');
        team.addAll(member1, member2);
        expect(team.toArray()).toEqual([member1, member2]);
    });

    test('Ошибка при повтоном добавлении member в team', () => {
        const member = new Character('Ольга');
        team.add(member);
        expect(() => { team.add(member); }).toThrow('Участник уже есть в команде.');
    });
});



