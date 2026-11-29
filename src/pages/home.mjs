import { readFileSync } from 'node:fs';
import { PROJECTS } from '../data/projects.mjs';
import { projectCard, formHtml } from '../layout.mjs';

const tpl = readFileSync(new URL('../partials/home-main.html', import.meta.url), 'utf8');
const sizes = ['g--l', 'g--m', 'g--s', 'g--s', 'g--s', 'g--s2', 'g--l2'];

export default [{
  url: '/',
  title: 'Artirenov — Rénovation et aménagement à Angers depuis 2007',
  desc: 'Artirenov rénove et aménage maisons, appartements, bureaux et commerces à Angers et dans le Grand Ouest, de l’étude à la remise des clés.',
  hero: 'photo',
  trail: [],
  render: () => tpl
    .replace('<!--GALLERY-->', PROJECTS.map((p, i) => projectCard(p, sizes[i])).join('\n'))
    .replace('<!--FORM-->', formHtml()),
}];
