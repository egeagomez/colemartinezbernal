'use strict';

window.PracticeContent = (() => {
  const animals = [
    ['snake', 'serpiente'], ['crocodile', 'cocodrilo'], ['peacock', 'pavo real'],
    ['raccoon', 'mapache'], ['leopard', 'leopardo'], ['chameleon', 'camaleón'],
    ['fox', 'zorro'], ['turtle', 'tortuga'], ['parrot', 'loro']
  ];
  const parts = [
    ['scales', 'escamas'], ['teeth', 'dientes'], ['feathers', 'plumas'],
    ['tail', 'cola'], ['fur', 'pelaje'], ['shell', 'caparazón'],
    ['spines', 'púas'], ['beak', 'pico']
  ];
  const choice = (prompt, answer, distractors, why) => ({
    type: 'choice', prompt, options: [answer, ...distractors], answer, why
  });
  const write = (prompt, example, why, alternatives = []) => ({
    type: 'write', prompt, example, why, bank: [],
    answer: [example, ...alternatives].map(value => value.toLowerCase().replace(/[.!?]+$/, ''))
  });
  const order = (prompt, sentence, why) => ({
    type: 'order', prompt, answer: sentence.split(' '), why
  });
  const match = (prompt, pairs, why) => ({ type: 'match', prompt, pairs, why });
  const read = (context, prompt, answer, distractors, why) => ({
    ...choice(prompt, answer, distractors, why), context
  });
  const audioClips = [
    'It has got scales and a long tail. It has not got legs.',
    'Look at the bird near the tree. It has got red and brown feathers.',
    'Has your animal got a shell? Yes, it has.',
    'The raccoon is behind a rock. The peacock is behind a tree.',
    'In Australia, this animal eats leaves and sleeps in trees.',
    'My animal has got a long tail and sharp teeth. It has not got fur.'
  ];
  const listen = (clip, prompt, answer, distractors, why) => ({
    ...choice(prompt, answer, distractors, why),
    audio: { src: 'audio/clip-' + (clip + 1) + '.mp3', transcript: audioClips[clip] }
  });
  const vocabulary = (words, instruction) => words.map(([english, spanish], index) =>
    choice(instruction + ' «' + spanish + '»', english,
      [words[(index + 2) % words.length][0], words[(index + 5) % words.length][0]],
      '“' + english + '” means “' + spanish + '”.'));
  const spelling = ([english, spanish]) =>
    write('Write it in English. «' + spanish + '»', english, 'Spell it: ' + [...english].join(' · ') + '.');

  const descriptions = [
    ['A snake', 'scales', true], ['A fox', 'feathers', false], ['A crocodile', 'sharp teeth', true],
    ['A leopard', 'fur', true], ['A parrot', 'teeth', false], ['A raccoon', 'a tail', true]
  ];
  const shortAnswers = [
    ['a turtle', 'a shell', true], ['a snake', 'legs', false], ['a peacock', 'feathers', true],
    ['a crocodile', 'fur', false], ['a leopard', 'a tail', true], ['a parrot', 'teeth', false]
  ];
  const yes = 'Yes, it has.';
  const no = "No, it hasn't.";

  const storyStart = 'Raccoon likes his furry tail. Peacock is proud of his colourful feathers. They say that Chameleon’s scales are boring. The three animals decide to play hide-and-seek.';
  const storyMiddle = 'Chameleon counts to fifty. He finds Raccoon behind a rock and Peacock behind a tree. Then it is Chameleon’s turn to hide.';
  const storyEnd = 'Raccoon and Peacock look for Chameleon. His scales can change colour, so he is hard to see. The other animals are impressed. They say sorry for being unkind.';
  const uk = 'Harry lives in the UK. There is a hedgehog in his garden. It has spines for protection and eats insects and snails. Harry feeds it in winter.';
  const australia = 'Rita lives in Australia. Her favourite animal is the koala. This mammal has grey fur, eats leaves and sleeps in trees for about eighteen hours a day.';
  const rescue = 'Owen lives in the USA. After a big fire in Australia, he and his family make small clay koalas. People give money for them. The money helps an animal rescue centre in Australia.';
  const birds = 'A blue tit has blue and yellow feathers. A robin has a red chest and brown feathers. You can see both birds in UK gardens and parks.';
  const owl = 'Jordan lives in Canada. His favourite bird is the snowy owl. Its white and grey feathers cover its feet and help keep them warm.';
  const otter = 'An otter is a mammal you can find in the UK. It has a long tail, swims well and eats fish.';

  const groups = [
    'Animals and body parts', 'Grammar and animal clues', 'Reading and science',
    'Speaking, listening and writing', 'Exam practice'
  ];
  const games = [
    {
      id: 'animal-names', group: 0, icon: '🦚', title: 'Name the animal',
      description: 'Read the Spanish clue and choose the animal in English.',
      questions: vocabulary(animals, 'Find the animal in English.')
    },
    {
      id: 'animal-parts', group: 0, icon: '🪶', title: 'Scales, fur and feathers',
      description: 'Find the English words for animal body parts and match the pairs.',
      questions: [
        ...vocabulary(parts, 'Find the body part in English.'),
        match('Match the English words to their meanings.', parts.slice(0, 4), 'Scales, teeth, feathers and tails help us describe animals.'),
        match('Match the English words to their meanings.', parts.slice(4), 'A turtle has a shell, a hedgehog has spines and a bird has a beak.')
      ]
    },
    {
      id: 'spelling', group: 0, icon: '✏️', title: 'Spell the key words',
      description: 'Write the ten words from the first lesson, plus three more from the unit.',
      questions: [...animals.slice(0, 5), ...parts.slice(0, 5), animals[6], animals[7], parts[5]].map(spelling)
    },
    {
      id: 'has-got', group: 1, icon: '🐊', title: 'Has got or hasn’t got?',
      description: 'Describe what animals have. Complete sentences and put words in order.',
      questions: [
        ...descriptions.map(([subject, part, hasPart]) => {
          const verb = hasPart ? 'has got' : "hasn't got";
          return choice(subject + ' ___ ' + part + '.', verb,
            [hasPart ? "hasn't got" : 'has got', 'have got'], subject + ' ' + verb + ' ' + part + '.');
        }),
        choice("It's ___ a long tail.", 'got', ['has', 'have'], '“It’s got” is short for “It has got”.'),
        choice("A turtle hasn't ___ fur.", 'got', ['has', 'have'], 'Use “got” after “hasn’t”.'),
        order('Build the sentence. «El pavo real tiene plumas».', 'The peacock has got feathers.', 'Put “has got” after the animal.'),
        order('Build the sentence. «No tiene pelaje».', "It hasn't got fur.", 'Put “hasn’t got” after “it”.'),
        write('Translate the whole sentence. «Tiene escamas».', "It's got scales.", 'Both “It’s got” and “It has got” work here.', ['It has got scales.']),
        write('Translate the whole sentence. «No tiene patas».', "It hasn't got legs.", 'Use “hasn’t got” to say what the animal does not have.', ['It has not got legs.'])
      ]
    },
    {
      id: 'has-it-got', group: 1, icon: '💬', title: 'Has it got…?',
      description: 'Ask about an animal and practise “Yes, it has” and “No, it hasn’t”.',
      questions: [
        ...shortAnswers.map(([animal, part, hasPart], index) => {
          const prompt = 'Has ' + animal + ' got ' + part + '?';
          const answer = hasPart ? yes : no;
          const why = 'Use “' + answer + '” to answer this question.';
          return index < 3 ? choice(prompt, answer, [hasPart ? no : yes, hasPart ? 'Yes, it is.' : "No, it isn't."], why) :
            write(prompt + ' Write a short answer.', answer, why, hasPart ? ['Yes it has'] : ["No it hasn't", 'No, it has not', 'No it has not']);
        }),
        choice('___ it got a long tail?', 'Has', ['Have', 'Is'], 'Put “Has” at the start of the question.'),
        choice('Has your animal ___ feathers?', 'got', ['has', 'have'], 'Put “got” after “your animal”.'),
        order('Ask in English. «¿Tiene caparazón?».', 'Has it got a shell?', 'Start with “Has it got”.'),
        order('Ask in English. «¿Tu animal tiene escamas?».', 'Has your animal got scales?', 'Start with “Has”, then say “your animal got scales?”.'),
        write('Write the full question. «¿Tiene dientes?».', 'Has it got teeth?', 'Start with “Has it got”.'),
        read('The mystery animal has got scales. It has not got legs or feathers.', 'What animal is it?',
          'A snake', ['A parrot', 'A fox'], 'A snake has scales and has not got legs.')
      ]
    },
    {
      id: 'mammals-and-reptiles', group: 2, icon: '🐢', title: 'Mammal or reptile?',
      description: 'Classify animals and compare fur, scales, eggs, blood and milk.',
      questions: [
        choice('Which animal is a mammal?', 'A fox', ['A turtle', 'A crocodile'], 'A fox is a mammal. It has got fur.'),
        choice('Which animal is a reptile?', 'A chameleon', ['A raccoon', 'A leopard'], 'A chameleon is a reptile. It has got scales.'),
        choice('What do baby mammals drink?', 'Their mother’s milk', ['Sea water', 'Leaf juice'], 'Mammals produce milk for their young.'),
        choice('What covers the body of a reptile?', 'Scales', ['Fur', 'Feathers'], 'Reptiles have scales.'),
        choice('What sort of blood have mammals got?', 'Warm blood', ['Cold blood', 'Blue blood'], 'Mammals are warm-blooded.'),
        choice('What sort of blood have reptiles got?', 'Cold blood', ['Warm blood', 'Blue blood'], 'Reptiles are cold-blooded.'),
        choice('Most reptiles ___.', 'lay eggs', ['produce milk', 'have feathers'], 'Most reptiles lay eggs.'),
        choice('True or false? All reptiles lay eggs.', 'False', ['True'], 'Most reptiles lay eggs. Some give birth to live young.'),
        choice('Most mammals ___ lay eggs.', "don't", ['do'], 'Most mammals give birth to live young.'),
        choice('Which two animals are mammals?', 'A leopard and a raccoon', ['A snake and a crocodile', 'A fox and a turtle'], 'Both the leopard and the raccoon have fur and are mammals.'),
        choice('Which two animals are reptiles?', 'A crocodile and a turtle', ['A fox and a raccoon', 'A parrot and a peacock'], 'Crocodiles and turtles are reptiles.'),
        write('A turtle has got a hard ___.', 'shell', 'The shell helps protect the turtle.')
      ]
    },
    {
      id: 'chameleon-story', group: 2, icon: '🦎', title: 'The chameleon’s tail',
      description: 'Read short passages about the story and answer in English.',
      questions: [
        read(storyStart, 'Which animal has colourful feathers?', 'Peacock', ['Raccoon', 'Chameleon'], 'Peacock is proud of his colourful feathers.'),
        read(storyStart, 'What game do the animals play?', 'Hide-and-seek', ['Football', 'Tag'], 'They decide to play hide-and-seek.'),
        read(storyStart, 'What do Raccoon and Peacock think about Chameleon’s scales at first?', 'They are boring.', ['They are beautiful.', 'They are blue.'], 'At first, they say Chameleon’s scales are boring.'),
        read(storyMiddle, 'Where does Raccoon hide?', 'Behind a rock', ['Behind a tree', 'Under a leaf'], 'Chameleon finds Raccoon behind a rock.'),
        read(storyMiddle, 'Where does Peacock hide?', 'Behind a tree', ['In the river', 'Behind a rock'], 'Chameleon finds Peacock behind a tree.'),
        read(storyMiddle, 'What number does Chameleon count to?', 'Fifty', ['Forty', 'Sixty'], 'Chameleon counts to fifty.'),
        read(storyEnd, 'Why is Chameleon hard to see?', 'His scales can change colour.', ['He can fly.', 'His tail falls off.'], 'Changing colour helps Chameleon blend in. That is camouflage.'),
        read(storyEnd, 'What do Raccoon and Peacock say at the end?', 'They say sorry.', ['They say goodbye.', 'They ask for food.'], 'They are sorry because they were unkind.')
      ]
    },
    {
      id: 'animals-around-the-world', group: 2, icon: '🌍', title: 'Animals around the world',
      description: 'Read about UK wildlife, Australian koalas, a Canadian owl and an animal rescue project.',
      questions: [
        read(uk, 'What has the hedgehog got for protection?', 'Spines', ['Feathers', 'A shell'], 'The spines protect the hedgehog.'),
        read(uk, 'What does the hedgehog eat?', 'Insects and snails', ['Fish and leaves', 'Fruit and seeds'], 'The hedgehog eats insects and snails.'),
        read(uk, 'When does Harry feed the hedgehog?', 'In winter', ['In spring', 'In summer'], 'Harry feeds it in winter.'),
        read(australia, 'Where does Rita live?', 'Australia', ['The UK', 'Canada'], 'Rita lives in Australia.'),
        read(australia, 'What does the koala eat?', 'Leaves', ['Insects', 'Fish'], 'The koala eats leaves.'),
        read(australia, 'How long does the koala sleep each day?', 'About 18 hours', ['About 8 hours', 'About 12 hours'], 'It sleeps in trees for about eighteen hours a day.'),
        read(rescue, 'What do Owen and his family make?', 'Small clay koalas', ['Toy parrots', 'Pictures of turtles'], 'They make small clay koalas.'),
        read(rescue, 'Who gets the money from the clay koalas?', 'An animal rescue centre', ['A zoo shop', 'Owen’s school'], 'An animal rescue centre in Australia gets the money.'),
        read(owl, 'What helps keep the snowy owl’s feet warm?', 'Feathers', ['Scales', 'Fur'], 'The snowy owl has got feathers on its feet.'),
        read(otter, 'Which sentence describes the otter?', 'It can swim.', ['It can fly.', 'It can change colour.'], 'The otter can swim and eats fish.')
      ]
    },
    {
      id: 'birdwatching', group: 3, icon: '🐦', title: 'Look at that bird!',
      description: 'Identify birds and practise a short conversation in the park.',
      questions: [
        read(birds, 'Which bird has got blue and yellow feathers?', 'A blue tit', ['A robin', 'A blackbird'], 'A blue tit has got blue and yellow feathers.'),
        read(birds, 'Which bird has got a red chest?', 'A robin', ['A blue tit', 'A peacock'], 'The robin has a red chest and brown feathers.'),
        read(birds, 'Where can you see both birds?', 'In gardens and parks', ['In the sea', 'In caves'], 'You can see both birds in UK gardens and parks.'),
        read('Sam: Look at that bird over there.\n\nAlex: Where?', 'What can Sam say next?', 'Next to the tree.', ['It eats leaves.', 'It’s a mammal.'], '“Next to the tree” tells Alex where the bird is.'),
        choice('How do you ask «¿Qué tipo de pájaro es?».', 'What type of bird is it?', ['What colour is the tree?', 'Where is your book?'], 'Use “What type of bird is it?” when you want to identify a bird.'),
        choice('How do you say «No lo sé».', 'I don’t know.', ['I can see it.', 'It’s beautiful.'], '“I don’t know” is a useful answer when you are unsure.'),
        order('Put the words in order. «Está debajo del árbol».', 'It is under the tree.', '“Under the tree” means “debajo del árbol”.')
      ]
    },
    {
      id: 'listening', group: 3, icon: '🎧', title: 'Listen and choose',
      description: 'Play each short recording and pick the answer that matches.',
      questions: [
        listen(0, 'Listen. Which animal do you hear about?', 'A snake', ['A turtle', 'A fox'], 'The animal has scales and a long tail, but it has not got legs.'),
        listen(1, 'Listen. What colour are the bird’s feathers?', 'Red and brown', ['Blue and yellow', 'Black and white'], 'The speaker says “red and brown feathers”.'),
        listen(2, 'Listen. What has the animal got?', 'A shell', ['Fur', 'Feathers'], 'The answer to “Has your animal got a shell?” is “Yes, it has.”'),
        listen(3, 'Listen. Which animal is behind the tree?', 'The peacock', ['The raccoon', 'The chameleon'], 'The peacock is behind the tree.'),
        listen(4, 'Listen. Which Australian animal is it?', 'A koala', ['A crocodile', 'A fox'], 'The koala eats leaves and sleeps in trees.'),
        listen(5, 'Listen. Which animal fits the clues best?', 'A crocodile', ['A leopard', 'A turtle'], 'A crocodile has a long tail and sharp teeth. It has not got fur.')
      ]
    },
    {
      id: 'writing', group: 3, icon: '📝', title: 'Write an animal fact file',
      description: 'Build sentences about an animal, its body and where it lives.',
      questions: [
        order('Build the opening. «Mi animal favorito es el koala».', 'My favourite animal is the koala.', 'Start with “My favourite animal is”.'),
        order('Describe the fox. «Tiene pelaje rojizo».', "It's got red-brown fur.", 'Use “It’s got” to describe the fox.'),
        write('Complete the fact file. «Tiene la cola larga». It’s got ___.', 'a long tail', 'Say “a long tail”. Put “long” before “tail”.'),
        write('Complete the fact file. «No tiene plumas». It hasn’t got ___.', 'feathers', '“Feathers” means “plumas”.'),
        order('Describe the bird. «Vive en parques y jardines».', 'It lives in parks and gardens.', 'Use “It lives in” to say where it lives.'),
        write('Complete the fact file. «Come hojas». It eats ___.', 'leaves', '“Leaves” is the plural of “leaf”.'),
        choice('Which sentence tells us where the animal lives?', 'It lives in trees.', ['It eats leaves.', 'It has got grey fur.'], '“It lives in…” tells us where you can find the animal.'),
        order('Describe an imaginary animal. «Tiene cabeza de loro».', "It's got the head of a parrot.", 'Use “the head of a parrot” for this part of your imaginary animal.')
      ]
    }
  ];

  for (const game of games) {
    game.questions.forEach((question, index) => { question.id = game.id + '-' + (index + 1); });
  }

  const examSelection = {
    'animal-names': [2, 3], 'animal-parts': [0, 3],
    spelling: [1, 7, 9], 'has-got': [4, 8, 11], 'has-it-got': [0, 3, 10],
    'mammals-and-reptiles': [1, 2, 6], 'chameleon-story': [3, 6],
    'animals-around-the-world': [0, 5], birdwatching: [4],
    listening: [1, 5], writing: [4]
  };
  games.push({
    id: 'exam', group: 4, icon: '🏆', title: 'Unit 2 practice test',
    description: 'Try a mixed round of vocabulary, grammar, reading, listening and writing.',
    questions: games.flatMap(game => examSelection[game.id].map(index => game.questions[index]))
  });

  const glossary = [
    ...animals, ...parts,
    ['mammal', 'mamífero'], ['reptile', 'reptil'], ['bird', 'ave'],
    ['lay eggs', 'poner huevos'], ['warm blood', 'sangre caliente'], ['cold blood', 'sangre fría'],
    ['hedgehog', 'erizo'], ['koala', 'koala'], ['otter', 'nutria'], ['owl', 'búho'],
    ['blue tit', 'herrerillo común'], ['robin', 'petirrojo'], ['blackbird', 'mirlo'],
    ['hide-and-seek', 'escondite'], ['camouflage', 'camuflaje'],
    ['behind a rock', 'detrás de una roca'], ['next to the tree', 'al lado del árbol'],
    ['under the tree', 'debajo del árbol'], ['over there', 'allí'],
    ["It's got scales.", 'Tiene escamas.'], ["It hasn't got fur.", 'No tiene pelaje.'],
    ['Has it got a shell?', '¿Tiene caparazón?'], [yes, 'Sí, lo tiene.'], [no, 'No, no lo tiene.']
  ];
  const theme = {
    storageKey: 'english-tercero-unit-2-animals',
    subject: 'English',
    title: 'Amazing',
    accent: 'animals',
    unit: 'English · Unit 2',
    description: 'Name animals, describe them in English and practise for your Unit 2 test.',
    mascot: '🦎',
    familyNote: 'En las preguntas de audio puedes repetir la grabación o abrir la transcripción.'
  };

  return { games, groups, glossary, theme };
})();
