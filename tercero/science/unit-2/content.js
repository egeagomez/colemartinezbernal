'use strict';

window.PracticeContent = (() => {
  const vertebrateGroups = ['Mammal', 'Bird', 'Fish', 'Reptile', 'Amphibian'];
  const temperatures = ['Warm-blooded', 'Cold-blooded'];
  const functions = ['Nutrition', 'Reproduction', 'Interaction'];
  const diets = ['Carnivore', 'Herbivore', 'Omnivore'];
  const reproduction = ['Viviparous', 'Oviparous', 'Ovoviviparous'];

  const choice = (prompt, options, answer, why) => ({ type: 'choice', prompt, options, answer, why });
  const choices = (options, rows) => rows.map(([prompt, answer, why]) => choice(prompt, options, answer, why));
  const match = (prompt, pairs, why) => ({ type: 'match', prompt, pairs, why });
  const order = (prompt, answer, why) => ({ type: 'order', prompt, answer, why });
  const write = (prompt, answer, why, bank = []) => ({ type: 'write', prompt, answer, why, bank });

  const groups = [
    'Meet the vertebrates',
    'The three vital functions',
    'Get to know each group',
    'Exam practice'
  ];

  const games = [
    {
      id: 'backbone', group: 0, icon: '🦴', title: 'What is a vertebrate?',
      description: 'Find the feature that all vertebrates share.',
      questions: [
        choice('Which body part do all vertebrates have?', ['A backbone', 'Wings', 'Scales'], 'A backbone', 'A backbone is a column of bones inside the body.'),
        choice('A turtle and a dog look very different. What makes them both vertebrates?', ['Both have a backbone', 'Both have fur', 'Both have a shell'], 'Both have a backbone', 'Turtles and dogs have a backbone even though their bodies look different.'),
        choice('Which animal is a vertebrate?', ['A salmon', 'A butterfly', 'A snail'], 'A salmon', 'A salmon is a fish. Fish have a backbone.'),
        choice('Which animal has no backbone?', ['A bee', 'A frog', 'A cat'], 'A bee', 'A bee is an insect. Insects are invertebrates.'),
        choice('A snake has no legs. Is it a vertebrate?', ['Yes, it has a backbone', 'No, all vertebrates have legs', 'No, only mammals have a backbone'], 'Yes, it has a backbone', 'Snakes have a backbone. Legs are not needed to be a vertebrate.'),
        write('Complete the sentence: Vertebrates have a ___.', ['backbone', 'spine'], 'Backbone and spine are two words for the same part.', ['backbone', 'shell', 'beak'])
      ]
    },
    {
      id: 'animal-groups', group: 0, icon: '🐢', title: 'Sort the animals',
      description: 'Put familiar animals into the five vertebrate groups.',
      questions: [
        ...choices(vertebrateGroups, [
          ['Which group does a jaguar belong to?', 'Mammal', 'A jaguar has fur and feeds its young with milk.'],
          ['Which group does a penguin belong to?', 'Bird', 'Penguins have feathers and lay eggs. They use their wings to swim.'],
          ['Which group does a seahorse belong to?', 'Fish', 'A seahorse is a fish. It has gills and fins.'],
          ['Which group does a crocodile belong to?', 'Reptile', 'A crocodile has dry, scaly skin and breathes with lungs.'],
          ['Which group does a salamander belong to?', 'Amphibian', 'Salamanders have moist skin and belong to the amphibian group.'],
          ['Which group does a dolphin belong to?', 'Mammal', 'Dolphins live in water, breathe air and feed their young with milk.'],
          ['Which group does a shark belong to?', 'Fish', 'Sharks use gills to get oxygen from water.'],
          ['Which group does a turtle belong to?', 'Reptile', 'A turtle is a reptile. Its shell protects its body.'],
          ['Which group does an owl belong to?', 'Bird', 'An owl has feathers, wings and a beak.'],
          ['Which group does a frog belong to?', 'Amphibian', 'Frogs have moist skin and go through metamorphosis.']
        ]),
        match('Match each group to one animal.', [
          ['Mammal', 'Camel'], ['Bird', 'Ostrich'], ['Fish', 'Salmon'], ['Reptile', 'Snake'], ['Amphibian', 'Toad']
        ], 'All five animals are vertebrates. Each one comes from a different group.')
      ]
    },
    {
      id: 'temperature', group: 0, icon: '🌡️', title: 'Warm-blooded or cold-blooded?',
      description: 'Use each animal’s group to work out how it keeps warm.',
      questions: [
        ...choices(temperatures, [
          ['How do we classify mammals such as cats?', 'Warm-blooded', 'Mammals keep their body temperature fairly steady.'],
          ['How do we classify fish such as goldfish?', 'Cold-blooded', 'A goldfish’s body temperature changes with the temperature of the water.'],
          ['How do we classify birds such as ostriches?', 'Warm-blooded', 'Ostriches are birds. Birds are warm-blooded.'],
          ['How do we classify reptiles such as snakes?', 'Cold-blooded', 'A snake can warm up in the sun or cool down in the shade.'],
          ['How do we classify amphibians such as frogs?', 'Cold-blooded', 'The temperature around a frog affects its body temperature.'],
          ['Is a penguin warm-blooded or cold-blooded?', 'Warm-blooded', 'A penguin is a bird and keeps a fairly steady body temperature even in cold water.']
        ]),
        choice('Which pair has two warm-blooded vertebrates?', ['A bat and an owl', 'A turtle and a salmon', 'A frog and a penguin'], 'A bat and an owl', 'The bat is a mammal and the owl is a bird. Both groups are warm-blooded.'),
        choice('Why might a lizard sit on a sunny rock?', ['To warm its body', 'To grow feathers', 'To breathe through gills'], 'To warm its body', 'A cold-blooded animal can use heat from its surroundings to warm up.')
      ]
    },
    {
      id: 'vital-functions', group: 1, icon: '🐾', title: 'What are the animals doing?',
      description: 'Spot nutrition, reproduction and interaction in action.',
      questions: [
        ...choices(functions, [
          ['A zebra eats some grass. Which vital function is this?', 'Nutrition', 'Food gives the zebra energy and nutrients.'],
          ['A penguin lays an egg. Which vital function is this?', 'Reproduction', 'An egg can develop into a new penguin.'],
          ['A rabbit hears a noise and hides. Which vital function is this?', 'Interaction', 'The rabbit detects a sound and reacts to it.'],
          ['A whale gives birth to a calf. Which vital function is this?', 'Reproduction', 'The birth of a new animal is part of reproduction.'],
          ['An owl catches a mouse and eats it. Which function is eating?', 'Nutrition', 'Eating provides the owl with energy and nutrients.'],
          ['A robin sings to warn another robin away. Which vital function is this?', 'Interaction', 'The robin uses sound to communicate.']
        ]),
        match('Match each vital function to what it does.', [
          ['Nutrition', 'Provides energy and nutrients'], ['Reproduction', 'Produces new animals of the same kind'],
          ['Interaction', 'Detects changes and responds to them']
        ], 'All animals carry out these three vital functions.')
      ]
    },
    {
      id: 'diets', group: 1, icon: '🌿', title: 'Who eats what?',
      description: 'Classify carnivores, herbivores and omnivores.',
      questions: [
        ...choices(diets, [
          ['A deer eats leaves and grass. What is it?', 'Herbivore', 'Herbivores eat plants.'],
          ['A jaguar eats other animals. What is it?', 'Carnivore', 'Carnivores eat other animals.'],
          ['A wild boar eats roots, fruit and insects. What is it?', 'Omnivore', 'Roots and fruit come from plants. Insects are animals.'],
          ['An owl catches and eats mice. What is it?', 'Carnivore', 'An owl eats other animals. Birds can have different diets.'],
          ['A zebra eats grasses. What is it?', 'Herbivore', 'Grasses are plants.'],
          ['A chicken eats seeds and worms. What is it?', 'Omnivore', 'A chicken eats plant foods and animals such as worms.'],
          ['A shark feeds on fish. What is it?', 'Carnivore', 'Fish are animals. A fish that eats other animals is a carnivore.']
        ]),
        match('Match each diet to its definition.', [
          ['Carnivore', 'Eats other animals'], ['Herbivore', 'Eats plants'], ['Omnivore', 'Eats plants and animals']
        ], 'We use what an animal eats to name its diet.'),
        choice('What can the shape of a bird’s beak help us work out?', ['What food it can pick up', 'Whether it has a backbone', 'Whether it is warm-blooded'], 'What food it can pick up', 'For example, a short, strong beak can help a bird crack seeds.')
      ]
    },
    {
      id: 'reproduction', group: 1, icon: '🥚', title: 'Eggs or live young?',
      description: 'Practise viviparous, oviparous and ovoviviparous.',
      questions: [
        ...choices(reproduction, [
          ['A giraffe calf grows inside its mother before it is born. What is the giraffe?', 'Viviparous', 'A giraffe gives birth to live young that develop inside the mother.'],
          ['A flamingo lays an egg and the chick hatches later. What is the flamingo?', 'Oviparous', 'Flamingos are birds. Birds lay eggs.'],
          ['A guppy’s eggs hatch inside the mother’s body. Which word describes this in the unit?', 'Ovoviviparous', 'In the unit, ovoviviparous means the eggs hatch inside the parent before the young come out.'],
          ['A penguin chick hatches from an egg laid by its mother. What is the penguin?', 'Oviparous', 'The mother lays the egg before the chick hatches.'],
          ['A bat gives birth to a pup that developed inside her. What is the bat?', 'Viviparous', 'Bats are mammals. A baby bat develops inside its mother and is born alive.'],
          ['A frog lays eggs in a pond. What is the frog?', 'Oviparous', 'The eggs are laid in water and hatch there.']
        ]),
        match('Match each word to its clue.', [
          ['Viviparous', 'The young develop inside the mother and are born alive'],
          ['Oviparous', 'The parent lays eggs that hatch outside its body'],
          ['Ovoviviparous', 'The eggs hatch inside the parent’s body']
        ], 'Ask whether the eggs hatch inside or outside the body.'),
        write('Write the word that describes animals that lay eggs, such as birds.', ['oviparous'], 'Birds are oviparous because they lay eggs.', ['viviparous', 'oviparous', 'ovoviviparous'])
      ]
    },
    {
      id: 'interaction', group: 1, icon: '🦓', title: 'Move, communicate and live together',
      description: 'Explore how animals react and interact with their environment.',
      questions: [
        choice('What does a shark use to swim?', ['Its fins and tail', 'Its beak and wings', 'Its front legs'], 'Its fins and tail', 'The tail pushes the shark through the water. The fins help it steer and stay balanced.'),
        choice('A deer hears a loud crack and runs away. What is the stimulus?', ['The sound', 'The running', 'The deer’s legs'], 'The sound', 'A stimulus is something the animal detects. Running is the response.'),
        choice('A robin sings loudly when another robin enters its area. What is it doing?', ['Protecting its territory', 'Finding oxygen in water', 'Changing into an adult'], 'Protecting its territory', 'A robin can use its song to tell other robins to keep away.'),
        choice('A bird gives an alarm call as a predator approaches. What is the call for?', ['To warn others of danger', 'To hatch its eggs', 'To grow new feathers'], 'To warn others of danger', 'Some animals use sound to tell others that danger is nearby.'),
        choice('During the breeding season, a male deer makes a loud call. What can this call help it do?', ['Attract a mate', 'Grow a new tail', 'Make its gills work'], 'Attract a mate', 'Animals can use sounds to attract a mate.'),
        match('Match each animal to the way it can live.', [
          ['A solitary rhinoceros', 'Alone'], ['Zebras in a herd', 'In a group'], ['Prairie dogs in a town', 'In a large community']
        ], 'Animals can live alone, in groups or in large communities.'),
        write('Complete the sentence: The surroundings where an animal lives are its ___.', ['environment'], 'An animal interacts with its environment, including other living things and the world around it.', ['territory', 'environment', 'stimulus'])
      ]
    },
    {
      id: 'mammals-birds', group: 2, icon: '🦉', title: 'Mammals and birds',
      description: 'Compare feathers, fur, breathing and how the young are born.',
      questions: [
        ...choices(['Mammals', 'Birds', 'Both'], [
          ['Which group has feathers?', 'Birds', 'Feathers cover birds, including those that cannot fly.'],
          ['Which group has hair or fur?', 'Mammals', 'Hair or fur is a mammal feature. Some mammals, like dolphins, have very little hair.'],
          ['Which group breathes with lungs?', 'Both', 'Mammals and birds both breathe air with lungs.'],
          ['Which group produces milk to feed its young?', 'Mammals', 'Feeding young with milk is a feature of mammals.'],
          ['Which group has a beak, two wings and two legs?', 'Birds', 'These are features of birds, including ostriches and penguins.']
        ]),
        choice('Which sentence about birds is true?', ['All birds lay eggs', 'All birds can fly', 'All birds eat meat'], 'All birds lay eggs', 'Birds are oviparous. Some birds cannot fly, and their diets vary.'),
        choice('How do most mammals have young?', ['They give birth to live young', 'They lay eggs in water', 'Their eggs hatch inside their bodies'], 'They give birth to live young', 'Most mammals are viviparous. A few, such as the platypus, lay eggs.'),
        choice('A bat flies. Why is it a mammal?', ['It has fur and feeds its young with milk', 'Anything with wings is a bird', 'Every flying animal has feathers'], 'It has fur and feeds its young with milk', 'Flight is shared by different groups. Fur and milk are clues that the bat is a mammal.'),
        choice('Which bird uses its wings to swim and cannot fly?', ['Penguin', 'Owl', 'Sparrow'], 'Penguin', 'A penguin’s wings work like flippers when it swims.')
      ]
    },
    {
      id: 'fish-reptiles', group: 2, icon: '🐟', title: 'Fish and reptiles',
      description: 'Use gills, lungs, scales and movement to tell them apart.',
      questions: [
        choice('What do fish use to breathe in water?', ['Gills', 'Feathers', 'Lungs like a turtle’s'], 'Gills', 'Gills take oxygen from water.'),
        choice('What does a sea turtle use to breathe?', ['Lungs', 'Gills', 'Fins'], 'Lungs', 'A sea turtle is a reptile and must come to the surface to breathe air.'),
        choice('What covers a typical reptile’s body?', ['Dry, scaly skin', 'Moist skin', 'Feathers'], 'Dry, scaly skin', 'Dry scales protect a reptile’s body.'),
        choice('Where can fish live?', ['In fresh water or salt water, depending on the species', 'Only in salt water', 'Only in fresh water'], 'In fresh water or salt water, depending on the species', 'Goldfish live in fresh water. Many sharks live in salt water.'),
        choice('What helps protect a turtle?', ['Its shell', 'Its feathers', 'Its gills'], 'Its shell', 'A turtle’s shell is part of its body and offers protection.'),
        choice('Which reptile can move without legs?', ['A snake', 'A crocodile', 'A chameleon'], 'A snake', 'Snakes slither, using muscles and scales to move along the ground.'),
        match('Match the animal to the clue.', [
          ['Snake', 'Slithers using its body'], ['Chameleon', 'Can use camouflage for protection'],
          ['Goldfish', 'Uses gills in fresh water']
        ], 'Fish and reptiles have different body parts and ways of moving.'),
        write('Write the word for the parts fish use to get oxygen from water.', ['gills', 'their gills', 'with gills'], 'Fish take oxygen from water using their gills.', ['fins', 'gills', 'scales'])
      ]
    },
    {
      id: 'amphibians', group: 2, icon: '💧', title: 'All about amphibians',
      description: 'Explore moist skin, eggs and how tadpoles and frogs breathe.',
      questions: [
        choice('What kind of skin does a frog have?', ['Moist skin', 'Dry scales', 'Fur'], 'Moist skin', 'A frog can also take in oxygen through its moist skin.'),
        choice('Where do frogs such as the ones in this unit lay their eggs?', ['In water', 'In a nest high in a tree', 'Inside their bodies'], 'In water', 'The eggs hatch into tadpoles that live in water.'),
        choice('What does a young tadpole use to breathe in water?', ['Gills', 'Feathers', 'Dry scales'], 'Gills', 'A young tadpole gets oxygen from water through its gills.'),
        choice('How can an adult frog breathe?', ['Through its lungs and skin', 'Only through gills', 'Through its fins'], 'Through its lungs and skin', 'A frog develops lungs and can also breathe through its moist skin.'),
        choice('Which amphibian usually keeps its tail as an adult?', ['Salamander', 'Frog', 'Toad'], 'Salamander', 'Salamanders keep their tails. A frog’s tail shrinks as it becomes an adult.'),
        choice('How do a frog’s strong back legs help it?', ['They help it jump', 'They help it fly', 'They help it breathe'], 'They help it jump', 'The frog pushes against the ground with its back legs to jump.'),
        match('Match the vertebrate to a body covering.', [
          ['Frog', 'Moist skin'], ['Crocodile', 'Dry, scaly skin'], ['Owl', 'Feathers'], ['Camel', 'Hair or fur']
        ], 'A body covering can help you identify the animal’s group.')
      ]
    },
    {
      id: 'frog-life-cycle', group: 2, icon: '🐸', title: 'From egg to frog',
      description: 'Put the stages in order and explain the changes.',
      questions: [
        order('Put the five stages of a frog’s life in order.', [
          'Eggs in water', 'Tadpole hatches', 'Back legs grow', 'Front legs grow', 'Adult frog'
        ], 'The back legs appear first, then the front legs. The tail shrinks as the frog develops.'),
        choice('What hatches from a frog egg?', ['A tadpole', 'An adult frog', 'A froglet with four legs'], 'A tadpole', 'Tadpoles hatch in water and breathe with gills when they are young.'),
        choice('Which legs usually appear first on a growing tadpole?', ['Back legs', 'Front legs', 'All four at once'], 'Back legs', 'The back legs appear before the front legs.'),
        choice('What happens to the tail as the froglet grows?', ['It gets shorter', 'It grows into a fin', 'It becomes a wing'], 'It gets shorter', 'The froglet gradually absorbs its tail as it develops.'),
        choice('What helps the adult frog breathe air when it moves onto land?', ['Its lungs', 'Its tail', 'Its gills'], 'Its lungs', 'Lungs develop as the tadpole changes into a frog.'),
        order('Put these events in order, starting with the egg.', [
          'Egg hatches', 'Tadpole swims with a tail', 'Froglet has four legs and a short tail', 'Adult frog has no tail'
        ], 'The froglet stage comes after the tadpole and before the adult frog.'),
        write('What is the big change from tadpole to frog called?', ['metamorphosis'], 'Metamorphosis is a major change in body form as an animal develops.', ['interaction', 'metamorphosis', 'nutrition'])
      ]
    },
    {
      id: 'fix-the-sentence', group: 3, icon: '✏️', title: 'Fix the science mistakes',
      description: 'Correct sentences like the ones in the unit review.',
      questions: [
        choice('“Amphibians have dry skin.” Which sentence is correct?', ['Amphibians have moist skin.', 'Amphibians have feathers.', 'Amphibians have fur.'], 'Amphibians have moist skin.', 'Frogs and salamanders have moist skin. Reptiles typically have dry, scaly skin.'),
        choice('“Reptiles breathe with gills.” Which sentence is correct?', ['Reptiles breathe with lungs.', 'Reptiles breathe with fins.', 'Reptiles breathe with feathers.'], 'Reptiles breathe with lungs.', 'Even reptiles that spend time in water, such as sea turtles, breathe air with lungs.'),
        choice('“All birds can fly.” Which sentence is correct?', ['Some birds cannot fly.', 'All birds can fly.', 'No birds can fly.'], 'Some birds cannot fly.', 'Penguins swim and ostriches run. Both are birds that cannot fly.'),
        choice('“All reptiles have four legs.” Which sentence is correct?', ['Some reptiles have no legs.', 'Every reptile has four legs.', 'Every reptile has two legs.'], 'Some reptiles have no legs.', 'Snakes belong to the reptile group and have no legs.'),
        choice('“Fish can only live in salt water.” Which sentence is correct?', ['Some fish live in fresh water.', 'Fish cannot live in fresh water.', 'Fish only live on land.'], 'Some fish live in fresh water.', 'A goldfish is a fresh-water fish.'),
        choice('“Most mammals lay eggs.” Which sentence is correct?', ['Most mammals give birth to live young.', 'Most mammals lay eggs in water.', 'Most mammals lay eggs in nests.'], 'Most mammals give birth to live young.', 'Most mammals are viviparous.'),
        write('Fix the missing word: Fish breathe through their ___.', ['gills'], 'Gills take oxygen from the water.'),
        write('Fix the sentence: Birds have ___ on their bodies.', ['feathers'], 'Feathers are a feature of all birds.')
      ]
    }
  ];

  for (const game of games) {
    game.questions.forEach((question, index) => { question.id = `${game.id}-${index + 1}`; });
  }

  // Use the same questions in practice and in the test so a mistake is saved only once.
  const testSelection = {
    backbone: [0],
    'animal-groups': [1, 5, 10],
    temperature: [4, 6],
    'vital-functions': [2, 6],
    diets: [2, 7],
    reproduction: [2, 7],
    interaction: [1, 5],
    'mammals-birds': [3, 5],
    'fish-reptiles': [1, 7],
    amphibians: [1, 2, 3],
    'frog-life-cycle': [0, 6],
    'fix-the-sentence': [3]
  };
  games.push({
    id: 'exam', group: 3, icon: '🏆', title: 'Unit 2 practice test',
    description: 'A mixed round of 24 questions with corrections you can practise again.',
    questions: games.flatMap(game => testSelection[game.id].map(index => game.questions[index]))
  });

  const glossary = [
    ['Vertebrate / backbone', 'Vertebrado / columna vertebral'],
    ['Mammal / bird / fish / reptile / amphibian', 'Mamífero / ave / pez / reptil / anfibio'],
    ['Warm-blooded / cold-blooded', 'De sangre caliente / de sangre fría'],
    ['Fur / feathers / scales / moist skin', 'Pelaje / plumas / escamas / piel húmeda'],
    ['Gills / lungs / fins / tail', 'Branquias / pulmones / aletas / cola'],
    ['Nutrition / reproduction / interaction', 'Nutrición / reproducción / relación'],
    ['Carnivore / herbivore / omnivore', 'Carnívoro / herbívoro / omnívoro'],
    ['Viviparous / oviparous / ovoviviparous', 'Vivíparo / ovíparo / ovovivíparo'],
    ['Stimulus / environment / territory', 'Estímulo / entorno / territorio'],
    ['Herd / community', 'Manada / comunidad'],
    ['Fresh water / salt water', 'Agua dulce / agua salada'],
    ['Egg / tadpole / froglet / adult frog', 'Huevo / renacuajo / rana joven / rana adulta'],
    ['Hatch / metamorphosis', 'Salir del huevo / metamorfosis']
  ];

  const theme = {
    storageKey: 'science-tercero-unit-2',
    subject: 'Science',
    title: 'Vertebrate',
    accent: 'animals',
    unit: 'Unit 2',
    description: 'Classify animals, find out how they live and follow a frog from egg to adult.',
    mascot: '🐸'
  };

  return { games, groups, glossary, theme };
})();
