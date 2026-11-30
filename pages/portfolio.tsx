import Grid from '@mui/material/Grid';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import React from 'react';
import Layout from '../components/Layout';
import PortfolioCard, { PortfolioItem } from '../components/PortfolioCard';

const babylonjs = { name: 'babylon.js', url: 'https://www.babylonjs.com/' };
const unity5 = { name: 'Unity3d 5', url: 'https://unity.com' };
const js13kNote = (library?: string): string =>
  `As a part of the JS13k Games Jam, submitted code must be less than 13 kilobytes${
    library ? ` (excluding the ${library} library)` : ''
  }`;

const portfolioItems: PortfolioItem[] = [
  {
    title: 'AL13YCAT',
    url: 'https://boldbigflank.itch.io/al13ycat',
    subtitle:
      'JS13kGames 2025 Entry (🥇Winner of the WebVR Category; Theme: Black Cat)',
    platform: 'Web/WebXR',
    framework: { name: 'three.js', url: 'https://threejs.org/' },
    media: { type: 'youtube', id: '9u9oEYCQNgw' },
    description: (
      <>
        <Typography variant="subtitle1" component="h3" sx={{ fontWeight: 700 }}>
          You are a cat DJ creating purrfect setlists.
        </Typography>
        ⭕The vinyl you choose to play after the previous one will either
        <br />
        🎉build up your combo or 💥break all progress.
        <br />
        Fill the meter to lock in a sequence.
        <br />
        <b>Finish all three sequences to win!</b>
      </>
    ),
    note: js13kNote('three.js'),
  },
  {
    title: 'The Emerald Serpent',
    url: 'https://boldbigflank.itch.io/the-emerald-serpent',
    subtitle:
      'JS13kGames 2024 Entry (#6 WebVR Category; Theme: Triskaidekaphobia)',
    platform: 'Web/WebXR',
    framework: babylonjs,
    media: {
      type: 'image',
      images: [
        {
          src: '/images/emerald-serpent.png',
          alt: '3d snake made of cubes with a 13 next to it',
        },
      ],
    },
    description:
      'You are trapped by a superstitious puzzle master who will test you with Physical, Mental, Skill and Mystery challenges. Reach the 13 in each one to banish the puzzle master and win the game.',
    note: js13kNote('three.js'),
  },
  {
    title: 'One Man Threat Ops',
    url: 'https://boldbigflank.itch.io/one-man-threat-ops',
    subtitle: "Uncrank'd Game Jam Entry (Theme: Reflector and/or Float)",
    platform: 'Playdate',
    framework: { name: 'Playdate SDK', url: 'https://play.date/dev/' },
    media: {
      type: 'image',
      playdate: true,
      images: [
        {
          src: '/images/onemanthreatops.gif',
          alt: 'One Man Threat Ops gameplay',
        },
      ],
    },
    description: (
      <>
        <div>Top Down Shooter for Playdate</div>
        <div>
          Use the crank to aim your character, and go toe to toe against alien
          bugs and humanoids.
        </div>
      </>
    ),
  },
  {
    title: 'The Mystery at Glamis Castle',
    url: 'https://boldbigflank.itch.io/the-mystery-at-glamis-castle',
    subtitle: 'JS13kGames 2023 Entry (Theme: 13th Century)',
    platform: 'Web/WebXR',
    framework: babylonjs,
    media: {
      type: 'image',
      images: [
        {
          src: '/images/js13k2023-scene.png',
          alt: 'a 3d model of Glamis Castle',
        },
      ],
    },
    description:
      'Solve puzzles to earn the spot of King in 13th century Scotland',
    note: js13kNote('babylon.js'),
  },
  {
    title: 'Harvest Puzzle Box',
    url: 'https://boldbigflank.itch.io/harvest-puzzle-box',
    subtitle: 'LDJam 52 Entry (Theme: harvest)',
    platform: 'Web',
    framework: { name: 'Unity v2021', url: 'https://unity.com' },
    media: {
      type: 'image',
      images: [
        {
          src: '/images/harvestpuzzle.png',
          alt: 'The Harvest Puzzle Box',
        },
      ],
    },
    description:
      'Prepare for harvest by solving puzzles related to Seed, Dirt, Water and Sun.',
  },
  {
    title: 'Beast',
    url: 'https://boldbigflank.itch.io/beast-for-playdate',
    platform: 'Playdate',
    framework: { name: 'Playdate Pulp', url: 'https://play.date/pulp/' },
    media: {
      type: 'image',
      images: [
        {
          src: '/images/beast-title.png',
          alt: 'Beast title screen',
        },
        {
          src: '/images/beast-gameplay.png',
          alt: 'Beast gameplay screen',
        },
      ],
    },
    description:
      "You play a diamond against a room full of monsters. You can move orthogonally, and the monsters can move diagonally. Don't let the monsters get to you. You can defeat monsters by squishing them between walls.",
  },
  {
    title: "Tut's Tomb",
    url: 'https://js13kgames.com/entries/tuts-tomb',
    subtitle: 'JS13k 2022 Entry (Theme: death)',
    platform: 'Web/WebXR',
    framework: babylonjs,
    media: { type: 'video', src: '/media/tuts-tomb-capture.webm' },
    description:
      'You are tasked with preparing King Tut to make the journey from death to the afterlife. Solve the two puzzles to complete the task.',
    note: js13kNote('babylon.js'),
  },
  {
    title: 'Sculpting Done Quick',
    url: 'https://js13kgames.com/entries/sculpting-done-quick',
    subtitle: 'JS13k 2020 Entry (Theme: 404)',
    platform: 'WebXR',
    framework: babylonjs,
    media: { type: 'video', src: '/media/sculpting-done-quick-capture.webm' },
    description:
      'Create sculptures from a model as fast as possible. After reaching 100%, try to do it without making mistakes. Share screenshots of your scoreboard to show off your achievements.',
    note: js13kNote('babylon.js'),
  },
  {
    title: 'Backlit - Treasure Escape',
    url: 'https://js13kgames.com/entries/backlit-treasure-escape',
    subtitle: 'JS13k 2019 Entry (Theme: back)',
    platform: 'WebXR',
    framework: babylonjs,
    media: { type: 'youtube', id: 'byXN4rrITcM' },
    description:
      'The moon is lined up perfectly to solve the puzzles and bring back an ancient treasure, the Golden Scarab!',
  },
  {
    title: 'Close To Me',
    url: 'https://js13kgames.com/entries/close-to-me',
    subtitle: 'JS13k 2018 Entry (Theme: offline)',
    platform: 'Web',
    framework: { name: 'kontra.js', url: 'https://straker.github.io/kontra' },
    media: { type: 'youtube', id: 'DF-QUmwBhcE' },
    description: (
      <>
        Heavily inspired by{' '}
        <Link
          href="https://www.justshapesandbeats.com/"
          target="_blank"
          rel="noreferrer"
        >
          Just Shapes and Beats.
        </Link>
        <br />
        Avoid the lines, or anything pink.
      </>
    ),
    note: js13kNote(),
  },
  {
    title: 'Polyhedron Runner - Demake',
    url: 'https://js13kgames.com/entries/polyhedron-runner',
    subtitle: 'JS13k 2017 Entry (Theme: lost)',
    platform: 'Web/WebXR',
    framework: { name: 'A-Frame', url: 'https://aframe.io' },
    media: { type: 'video', src: '/media/polyhedron-runner-capture.webm' },
    description:
      'You are flying into ever expanding polyhedrons. Move your body around to line up with the holes in each before you collide.',
    note: js13kNote('A-Frame'),
  },
  {
    title: 'Hyper Tiles',
    url: 'https://play.google.com/store/apps/details?id=com.alexboldit.hexagon&hl=en_US&gl=US',
    subtitle: 'One Game A Month entry',
    platform: 'Android/iOS',
    framework: unity5,
    media: { type: 'youtube', id: 'WWhYro5_sGI' },
    description: (
      <>
        Tap the tiles as fast as you can. Missing is an instant loss. Compete
        against friends for the best score.
        <br />
        Hyper Tiles is an even more challenging but brutally fair tile tapping
        game. Perfect for short bursts or long bus rides.
      </>
    ),
  },
  {
    title: '138 Polyhedron Runner',
    url: 'https://play.google.com/store/apps/details?id=com.alexboldit.onethreeeight&hl=en_US&gl=US',
    subtitle: 'One Game A Month entry',
    platform: 'Android/iOS',
    framework: unity5,
    media: { type: 'youtube', id: 'sJYXTYaWGgs' },
    description:
      'Fly through an endless assault of polyhedrons at breakneck speed. Rotate shapes to find the gaps, or get sent hurtling back to oblivion.',
  },
  {
    title: 'Spheroid Cyclone',
    url: 'https://play.google.com/store/apps/details?id=com.alexboldit.cyclone&hl=en_US&gl=US&pli=1',
    subtitle: 'One Game A Month entry',
    platform: 'Android/iOS',
    framework: unity5,
    media: { type: 'youtube', id: 'phSSBvi52jE' },
    description:
      'Dash down the endless tunnel and avoid obstacles in this wicked awesome psychedelic adventure.',
  },
];

export const Portfolio = (): React.JSX.Element => {
  return (
    <Layout
      customMeta={{
        title: 'Portfolio - Alex Swan',
      }}
    >
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 3 }}>
        Alex&apos;s Personal Portfolio
      </Typography>
      <Grid container spacing={3}>
        {portfolioItems.map((item) => (
          <Grid key={item.url} size={{ xs: 12, md: 6 }}>
            <PortfolioCard item={item} />
          </Grid>
        ))}
      </Grid>
    </Layout>
  );
};

export default Portfolio;
