// Collaborative project. The reference informs the narrative order; copy is
// adapted for this portfolio rather than transferring another author's "I".
const media='./assets/projects/in-motion/study/';
const figure=(name,width,height,caption,options={})=>({src:media+name,width,height,caption,...options});
const sketch=(name,width,height,caption)=>figure(name,width,height,caption,{inkDrawing:true,borderless:true});
const diagram=(name,width,height,caption,options={})=>figure(name+'-light.svg',width,height,caption,{
  darkSrc:media+name+'-dark.svg',wide:true,borderless:true,diagram:width>700,maxWidth:width,...options
});

export const tallyHero={
  hero:media+'cover.webp',
  heroAlt:'Tally tactile keypad, payment bell and companion interface arranged on a market counter',
  heroFit:'contain'
};
export const tallyMetadata={
  name:'Tally',discTitle:'Tally',discSubtitle:'TACTILE PAYMENTS · COUNT ON IT',year:'2026',
  category:'Product Management / Human-Centred Design',role:'CIO / Information',
  cover:media+'cover.webp',coverCrop:{zoom:1,positionX:.38,positionY:.5},
  overview:'A tactile, modular point-of-sale system shaped around market traders',
  pitch:'Redesigning micro-transactions by shifting from speed-focused screens to tactile controls that build confidence.',
  description:'Physical keys and clear payment feedback bring confidence to a busy market counter.',
  headline:'Confidence in every transaction.',
  lede:'Tally is a modular point-of-sale system for outdoor food markets. We used field research and co-design to focus the product on two moments where confidence matters most: entering an order and confirming payment.',
  collection:'Product Management',
  credits:[['SKILLS','Product Strategy · User Research · Cross-Functional Delivery']]
};

export const tallyStudy={
  chapters:[
    {
      label:'Discovery & problem definition',title:'What slows down a sale?',
      intro:[
        'We conducted 11 qualitative interviews and field observations across three food markets. At the bakery stall, weak physical feedback made the trader pause to check which input had registered and whether payment had gone through.',
        'We mapped the journey from browsing and ordering to packing, payment and handover. Customer indecision, occupied hands and poor screen visibility created different kinds of friction. Order entry and payment confirmation gave us two points to improve.'
      ],
      notes:[
        ['Hold the food','Tongs occupy one hand.',{src:media+'hand-tongs.svg',width:66,height:82}],
        ['Open the bag','Packaging occupies the other.',{src:media+'hand-bag.svg',width:64,height:82}],
        ['Take the payment','The terminal asks for a third.',{src:media+'hand-payment.svg',width:65,height:82}]
      ],
      figureGroups:[
        {label:'Observe the work',figures:[
          figure('field-interview.webp',1224,941,'Field research · Listening to food-market traders'),
          figure('pos-friction.webp',306,366,'Existing POS · Small touchscreen targets at the stall')
        ]},
        {label:'User journey mapping & root cause analysis',figures:[
          diagram('transaction-flow',1155,230,'From approach to handover · Transaction stages and their bottlenecks'),
          diagram('customer-indecision',221,66,'Customer journey · A queue can turn hesitation into an abandoned purchase',{maxWidth:440})
        ]}
      ]
    },
    {
      label:'Product strategy',title:'Prioritise order entry and payment confirmation.',
      transitionQuote:'We stopped designing for speed and started designing for confidence.',
      testimony:{title:'The failure shows up at 2 ends',items:[
        {label:'Input – what the vendor does to enter a sale.',quote:'“It (traditional cash register) makes a single noise every time you press a button. If I’ve slightly pressed between the two, I’ll never be able to tell. The only way I can check is physically; I have to be paying attention to it.',emphasis:'Nothing’s telling me what’s happening.',author:'Laurence'},
        {label:'Output – Knowing the transaction completed.',quote:'“When the payment goes through, it makes no noise. I don’t know it’s done. The customer doesn’t know it’s done.',emphasis:'There’s a hesitation at the end.',ending:'I lose transactions sometimes.',author:'Laurence'}
      ]},
      intro:[
        'During co-design with Laurence at the Southbank Centre food market, we traced the delays to screen checks, mis-taps and uncertain payment status.',
        'We prioritised two outcomes for the first prototype. The trader should be able to confirm an input by feel, and both people should know when payment is complete.'
      ],
      notes:[
        ['Input','A firm, tangible response confirms each press.'],
        ['Completion','A shared signal tells trader and customer that payment is finished.']
      ],
      figures:[
        figure('co-design.webp',2384,1298,'Co-design · Shaping the system with Laurence',{wide:true}),
        diagram('confidence-journey',873,314,'Confidence journey · Where uncertainty interrupts a transaction')
      ]
    },
    {
      label:'Product requirements & user flows',title:'Specify what the trader needs at each step.',
      intro:[
        'I defined the functional requirements around two steps in the transaction. For order entry, I specified raised keys that snap into a pogo-pin grid so traders can locate them by touch, with an audible click and an LED quantity indicator. For payment completion, I specified a separate audible and visible signal that both people can recognise.',
        'We considered free placement and chose a fixed pogo-pin grid with movable keys. Defined positions give each key a reliable connection and make the layout easier to learn. Traders can still regroup keys as the menu changes.'
      ],
      notes:[
        ['Find the right key','Raised, differentiated keys and magnetic alignment let the trader locate controls by touch.'],
        ['Confirm order entry','A firm, audible click confirms a press. LEDs show the quantity entered.'],
        ['Confirm payment','A bell and rising flag make a successful payment audible and visible to both people.']
      ],
      figureGroups:[
        {label:'Shape the layout',figures:[
          figure('button-shapes.webp',2384,1013,'Co-design · Testing button shapes and sizes'),
          figure('layout-test.webp',1236,757,'Layout trial · Arranging physical targets at the stall'),
          figure('categorical-layout.webp',1252,808,'Mental model · Product categories rather than counter coordinates',{background:'#eee8dc'})
        ]},
        {label:'Refine the interaction',figures:[
          figure('blue-switch.webp',198,204,'Switch trial · A firm, audible click'),
          figure('quantity-led.webp',993,1029,'Physical prototype · LED quantity feedback'),
          sketch('rotary-cap.webp',444,240,'Quantity input · Exploring a rotary control'),
          sketch('split-cap-sketch.webp',940,581,'Form exploration · Primary and secondary cap surfaces'),
          figure('split-cap-prototype.webp',663,657,'Prototype · A split-cap input'),
          figure('tapered-cap.webp',942,588,'Physical detail · A tapered gap between controls')
        ]}
      ]
    },
    {
      label:'Onboarding & adoption',title:'Make the system easy to learn.',
      intro:'We used distinct names for Tally Keys and Tally Bell so the parts are easy to identify. The packaging and quick-start guide introduce the kit before it reaches the counter.',
      figures:[
        figure('tally-mark.png',1120,500,'Tally · The original mark and product promise',{wide:true,maxWidth:620,borderless:true,brandMark:true}),
        figure('packaging.webp',4320,3339,'Packaging · Tally Keys, Tally Bell and quick-start guide',{wide:true}),
        figure('posters.webp',4320,2877,'Applied identity · Tally in a shopfront setting',{wide:true})
      ]
    },
    {
      label:'Cross-functional delivery',title:'Integrate the keys, base and bell.',
      intro:[
        'I collaborated with teammates working on electronics and mechanical design to integrate Bluetooth Low Energy (BLE) and the ESP32 into the prototype. We aligned the user flow with the hardware from order entry through payment confirmation. Magnets locate the movable keys, and pogo pins carry power and data to the base.',
        'CAD and successive base prototypes helped the team work through the fit and connection between the key modules and base. The bell and flag gave the payment-confirmation unit its own distinct signal.'
      ],
      figureGroups:[
        {label:'Resolve the assembly',figures:[
          figure('exploded-transparent.png',2384,1376,'Exploded assembly · Key module, modular base and payment-confirmation unit',{wide:true,maxWidth:1120,borderless:true})
        ]},
        {label:'Prototype the system',figures:[
          figure('base-prototypes.webp',2384,952,'Prototyping · Developing the modular base'),
          figure('concept-validation.webp',1542,948,'Early validation · Sticky notes stand in for physical keys')
        ]}
      ]
    },
    {
      label:'Prototype in context',title:'Fit the system into a busy stall.',
      intro:'The final visualisations show where traders can place the keypad and payment bell while keeping their products visible and their packing area clear.',
      figures:[
        figure('final-renders.webp',4311,2184,'Product visualisation · The complete Tally system at the counter',{wide:true,maxWidth:1120}),
        figure('in-use.webp',1666,1736,'In context · Tally’s keypad on Laurence’s bakery counter',{wide:true,maxWidth:620})
      ]
    },
    {
      label:'Validation & iteration',title:'Test the complete transaction during busy service.',
      figures:[{type:'video',src:media+'tally-film.mp4',poster:media+'tally-film-poster.jpg',width:1280,height:720,autoplayOnView:true,caption:'Tally · Plays muted; turn on sound to hear the film.'}],
      intro:'We started with a low-fidelity trial at Laurence’s stall to test whether physical targets would make order entry easier.',
      notes:[
        ['Hypothesis','Physical targets will reduce hesitation during a transaction by making the right input easier to find.'],
        ['Methodology','We used sticky notes as stand-ins for larger physical keys and tried them in the existing order-entry workflow at the stall.'],
        ['Results & insights','The early sticky-note trial reported a 75% improvement. The existing transaction took 15–20 seconds, and we set an 8–10-second target for the complete system.'],
        ['Next steps','Pilot the complete working system with more traders during busy service. Track transaction time and confirmation errors, then measure adoption and trader retention across multiple market days.']
      ]
    }
  ],
  resourcesLabel:'Project film',
  links:[]
};
