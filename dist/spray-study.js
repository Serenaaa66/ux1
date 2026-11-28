import {reportPreviews} from './report-previews.js';

// Source: WHYYYYY SPRAY.pdf, all 14 physical pages, in their original order.
// The project is a tested design prototype, not a deployed station installation
// or a clinically validated mental-health intervention.
const media='./assets/projects/spray/';
const report=reportPreviews.spray;

export const sprayProject={
  id:'spray',art:9,demo:false,
  name:'WHYYYYY SPRAY',discTitle:'WHYYYYY SPRAY',discTitleLines:['WHYYYYY','SPRAY'],discSubtitle:'PLAYFUL COMMUTER EXPERIENCES',
  year:'2025',category:'Human-Centred Design Engineering',
  cover:media+'fountain-disc-cover.png',coverInk:'#eee7d9',
  coverCrop:{fit:'disc',zoom:1.06,background:'#232322'},
  hero:media+'fountain-exploded.png',heroFit:'contain',
  heroAlt:'WHYYYYY SPRAY exploded view showing the fountain structure, electronics and four central player statues',
  overview:'A walk-up fountain memory game designed around waiting commuters',
  description:'User research and iterative prototypes turn water, light and sound into a short, shared moment of play.',
  headline:'Gamifying the Commuter Experience',
  lede:'A data-driven interactive experience designed to ease commuter stress and encourage participation while passengers wait for their trains.',
  collection:'Human-Centred Design',
  credits:[
    ['SKILLS','Market Validation · A/B Testing · Agile Iteration · User Research · Gamification · Prototyping']
  ],
  caseStudy:{
    chapters:[{
  "label": "Storyboard",
  "layout": "storyboard",
  "title": "From a passing glance to a shared win.",
  "intro": "Follow the ten-step journey: notice the fountain, discover the interaction, invite friends and remember the sequence together.",
  "figures": [
    {
      "src": "./assets/projects/spray/storyboard/01.png",
      "width": 538,
      "height": 538,
      "borderless": true,
      "caption": "01 · Notice — The fountain catches the user’s attention."
    },
    {
      "src": "./assets/projects/spray/storyboard/02.png",
      "width": 604,
      "height": 604,
      "borderless": true,
      "caption": "02 · Discover — A passer-by accidentally presses a button, lighting up one statue."
    },
    {
      "src": "./assets/projects/spray/storyboard/03.png",
      "width": 260,
      "height": 586,
      "borderless": true,
      "caption": "03 · Reset — Twenty seconds after the passer-by leaves, the game ends automatically and all lights turn off."
    },
    {
      "src": "./assets/projects/spray/storyboard/04.png",
      "width": 492,
      "height": 506,
      "borderless": true,
      "caption": "04 · Try — The user taps a button and discovers that one statue lights up."
    },
    {
      "src": "./assets/projects/spray/storyboard/05.png",
      "width": 696,
      "height": 696,
      "borderless": true,
      "caption": "05 · Invite — The user calls two friends to step on the buttons; two more statues light up."
    },
    {
      "src": "./assets/projects/spray/storyboard/06.png",
      "width": 740,
      "height": 740,
      "borderless": true,
      "caption": "06 · Listen — An audio clue says: “Remember, remember, remember the order.”"
    },
    {
      "src": "./assets/projects/spray/storyboard/07.png",
      "width": 558,
      "height": 424,
      "borderless": true,
      "caption": "07 · Watch — Fountains spray in sequence, with one jet per player at each step."
    },
    {
      "src": "./assets/projects/spray/storyboard/08.png",
      "width": 304,
      "height": 396,
      "borderless": true,
      "caption": "08 · Try again — Pressing a wrong button makes the light flash twice, then turn off."
    },
    {
      "src": "./assets/projects/spray/storyboard/09.png",
      "width": 594,
      "height": 594,
      "borderless": true,
      "caption": "09 · Remember — Pressing the correct button lights it up, triggers a fountain and plays music."
    },
    {
      "src": "./assets/projects/spray/storyboard/10.png",
      "width": 592,
      "height": 658,
      "borderless": true,
      "caption": "10 · Win — Complete the button sequence correctly: all fountains activate, music plays for 15 seconds and all lights shine."
    }
  ]
},{
      label:'The Insight',title:'Turn waiting into play.',
      notes:[
        ['The Problem','A 2023 study found that severe psychological distress among adults in England rose by 46% between April 2020 and December 2022 (Jackson et al.). Our commuter journey map identified time spent waiting for a train as a point of frustration.'],
        ['The Objective','Use a short, low-effort game to make waiting more relaxing and give commuters a reason to take part.']
      ]
    },{
      label:'Idea Validation & User Research',title:'Use public votes to choose what to prototype.',
      notes:[
        ['Concept Voting','We collected votes from 50 people to narrow 15 initial concepts to one. We prioritised the top-voted idea for prototyping and used commuter feedback to refine it.'],
        ['Target Audience','Working professionals and students waiting for trains during peak hours.']
      ]
    },{
      label:'Agile Iteration & A/B Testing',title:'Low-effort but rewarding.',
      intro:'We compared low-fidelity gameplay variants with 10 users across Groups A and B. We used player feedback to assess engagement and cognitive load, including how easy the sequence was to follow and remember.',
      notes:[
        ['Feedback','“The sequence was too long, it felt like luck.”'],
        ['Iteration','Added visual clues and shortened the sequence, making the experience “low-effort but rewarding.”'],
        ['Feedback','“Hard to remember when lights are too similar.”'],
        ['Iteration','Gave each fountain its own icon and colour so players could tell them apart and remember the sequence.']
      ]
    },{
      label:'The Outcome',title:'From tested gameplay to a working prototype.',
      intro:[
        'We built a working 1:20 high-fidelity prototype that combined music, interactive lighting and fountain mist in one playable memory game.',
        'During an earlier follow-up test, all eight participants understood the rules without an explanation after we refined the game prompts.'
      ],
      notes:[
        ['Result','Successfully transformed a negative daily touchpoint into a positive, engaging game.'],
        ['Product Relevance','This project shows how I use behavioural insights and journey mapping to define product features, then use A/B testing and feedback to refine them. We tested the sequence with LEDs early, then integrated light, music and mist into the physical build.']
      ],
      figureGroups:[{
        label:'High-fidelity prototype',
        figures:[
          {src:media+'prototype/high-fidelity-1.webp',width:1800,height:1200,caption:'The assembled 1:20 fountain game prototype'},
          {src:media+'prototype/high-fidelity-2.webp',width:1800,height:1200,caption:'Overhead view of the player buttons and fountain modules'},
          {src:media+'prototype/high-fidelity-3.webp',width:1800,height:1200,caption:'Close-up of an illuminated button and the central figures'}
        ]
      }]
    },{
      label:'Project report',title:'Explore the full project.',
      notes:[['Team','Stanley Liu · Siyi Yu · Unico Yin · Zipei Weng · Zhuangyi Huang']],
      figures:report.pages
    }],
    resourcesLabel:'Project report',
    links:[{label:'Download full report · PDF',href:report.href,download:report.filename}]
  }
};
