/**
 * Kho từ vựng Tiếng Anh tiểu học (lớp 1–5) hoàn toàn bằng tiếng Anh
 * kèm gợi ý (clue), câu ngữ cảnh (sentence) và dữ liệu dự phòng cho các API.
 */
import { GRADES, type Grade } from '../types';

export type WordCategory =
  | 'color'
  | 'animal'
  | 'number'
  | 'school item'
  | 'family member'
  | 'toy'
  | 'food & drink'
  | 'body part'
  | 'weather'
  | 'place'
  | 'job'
  | 'day of the week'
  | 'sport & game'
  | 'action'
  | 'adjective'
  | 'health'
  | 'nature';

export interface VocabularyWord {
  en: string;
  category: WordCategory;
  /** Gợi ý ngắn bằng tiếng Anh (không chứa chính từ `en`). */
  clue: string;
  /** Câu tiếng Anh có từ cần điền đặt trong [ngoặc vuông]. */
  sentence: string;
  grade: Grade;
}

/** Ghi gọn: [từ, nhóm, gợi ý tiếng Anh, câu ngữ cảnh có [từ]]. */
type Entry = readonly [word: string, category: WordCategory, clue: string, sentence: string];

const BY_GRADE: Record<Grade, readonly Entry[]> = {
  1: [
    ['red', 'color', 'the color of ripe strawberries and fire trucks', 'Ripe strawberries are [red].'],
    ['blue', 'color', 'the color of a clear daytime sky', 'The clear sky is [blue].'],
    ['green', 'color', 'the color of grass and tree leaves', 'Fresh grass and tree leaves are [green].'],
    ['yellow', 'color', 'the color of lemons and sunflowers', 'Ripe lemons and sunflowers are [yellow].'],
    ['black', 'color', 'the darkest color, like coal or a starless night', 'Coal and a dark night sky are [black].'],
    ['white', 'color', 'the color of snow and cotton clouds', 'Clean snow is [white].'],
    ['pink', 'color', 'a light color made by mixing red and white', 'Mix red and white paint to make [pink].'],
    ['cat', 'animal', 'a small furry pet that says "meow"', 'A [cat] says "meow" and catches mice.'],
    ['dog', 'animal', 'a friendly pet that barks "woof"', 'A [dog] barks "woof" and wags its tail.'],
    ['fish', 'animal', 'an animal with fins that swims in water', 'A [fish] has fins and lives in water.'],
    ['bird', 'animal', 'an animal with feathers and wings that flies', 'A [bird] uses its wings to fly in the sky.'],
    ['duck', 'animal', 'a water animal with webbed feet that says "quack"', 'A [duck] swims on the pond and says "quack".'],
    ['pig', 'animal', 'a farm animal with a curly tail that says "oink"', 'A farm [pig] has a curly tail and says "oink".'],
    ['cow', 'animal', 'a big farm animal that gives milk and says "moo"', 'A [cow] eats grass, says "moo", and gives milk.'],
    ['hen', 'animal', 'a female farm chicken that lays eggs', 'A [hen] lives on a farm and lays eggs.'],
    ['one', 'number', 'the first counting number (1)', 'Every person has [one] nose.'],
    ['two', 'number', 'the number after one (1 + 1)', 'One plus one equals [two].'],
    ['three', 'number', 'the number of sides on a triangle (3)', 'A triangle has [three] sides.'],
    ['four', 'number', 'the number after three (2 + 2)', 'Two plus two equals [four].'],
    ['five', 'number', 'the number of fingers on one hand (5)', 'You have [five] fingers on one hand.'],
    ['pen', 'school item', 'a writing tool filled with ink', 'My teacher writes with a blue ink [pen].'],
    ['book', 'school item', 'something with many pages that you read', 'Open your [book] and read the story.'],
    ['bag', 'school item', 'something you carry on your back for school things', 'I put my notebooks inside my school [bag].'],
    ['desk', 'school item', 'a small table where a student sits in class', 'Please sit quietly at your [desk] in class.'],
    ['mother', 'family member', 'your female parent (mom)', 'My [mother] is my female parent; I call her Mom.'],
    ['father', 'family member', 'your male parent (dad)', 'My [father] is my male parent; I call him Dad.'],
    ['sister', 'family member', 'a girl who has the same parents as you', 'She is my parents’ daughter, so she is my [sister].'],
    ['brother', 'family member', 'a boy who has the same parents as you', 'He is my parents’ son, so he is my [brother].'],
    ['ball', 'toy', 'a round toy that you kick, throw, or bounce', 'Kick the round [ball] into the goal.'],
    ['doll', 'toy', 'a toy that looks like a small person or baby', 'She puts a pretty dress on her toy [doll].'],
    ['kite', 'toy', 'a light toy on a long string that flies in the wind', 'We fly a [kite] high in the windy sky.'],
    ['car', 'toy', 'a vehicle or toy with four wheels that drives on roads', 'A [car] has four wheels and drives on the road.'],
    ['milk', 'food & drink', 'a white drink that comes from cows', 'I drink a glass of warm white [milk] every morning.'],
    ['cake', 'food & drink', 'a sweet baked dessert often eaten on birthdays', 'We put birthday candles on the sweet [cake].'],
    ['egg', 'food & drink', 'an oval food with a shell laid by a chicken', 'A chicken laid a fresh [egg] in the nest.'],
    ['apple', 'food & drink', 'a round crunchy fruit that is red or green', 'She bit into a crunchy red [apple].'],
  ],
  2: [
    ['six', 'number', 'the number after five (5 + 1)', 'Five plus one equals [six].'],
    ['seven', 'number', 'the number of days in one week (7)', 'There are [seven] days in a week.'],
    ['eight', 'number', 'the number of legs a spider has (8)', 'A spider has [eight] legs.'],
    ['nine', 'number', 'the number before ten (10 - 1)', 'Ten minus one equals [nine].'],
    ['ten', 'number', 'the number of fingers on two hands (10)', 'You have [ten] fingers on two hands.'],
    ['ruler', 'school item', 'a flat straight tool used to measure and draw lines', 'Use a [ruler] to draw a straight line.'],
    ['pencil', 'school item', 'a wooden tool with gray lead for writing and drawing', 'Write with a [pencil] so you can erase mistakes.'],
    ['eraser', 'school item', 'a small rubber tool used to rub out pencil marks', 'Use an [eraser] to rub out the wrong word.'],
    ['crayon', 'school item', 'a colored wax stick used for coloring pictures', 'He colored the sun with a yellow [crayon].'],
    ['baby', 'family member', 'a very young child who cannot walk or talk yet', 'The tiny [baby] is sleeping in the crib.'],
    ['grandma', 'family member', 'the female parent of your mom or dad', 'My [grandma] is my mother’s mom.'],
    ['grandpa', 'family member', 'the male parent of your mom or dad', 'My [grandpa] is my father’s dad.'],
    ['hand', 'body part', 'the part at the end of your arm with five fingers', 'Raise your [hand] if you know the answer.'],
    ['eye', 'body part', 'the part of your face that you use to see', 'Close one [eye] and look through the telescope.'],
    ['nose', 'body part', 'the part in the middle of your face for smelling', 'You smell sweet flowers with your [nose].'],
    ['ear', 'body part', 'the part on the side of your head for hearing sounds', 'Listen to the soft music with each [ear].'],
    ['mouth', 'body part', 'the part of your face used for eating and speaking', 'Open your [mouth] to brush your teeth.'],
    ['head', 'body part', 'the top part of your body where your brain is', 'Wear a helmet to protect your [head].'],
    ['hair', 'body part', 'the soft strands growing on top of your head', 'She brushes her long black [hair] every morning.'],
    ['foot', 'body part', 'the part at the bottom of your leg that wears a shoe', 'Put a sock and a shoe on each [foot].'],
    ['banana', 'food & drink', 'a long curved fruit with a yellow peel', 'Peel the long yellow [banana] before eating it.'],
    ['orange', 'food & drink', 'a round juicy citrus fruit rich in vitamin C', 'I peeled a juicy [orange] and ate the slices.'],
    ['mango', 'food & drink', 'a sweet tropical fruit with yellow flesh and one big seed', 'This ripe yellow [mango] tastes sweet and juicy.'],
    ['bread', 'food & drink', 'baked food sliced to make toast or sandwiches', 'I spread butter on two slices of [bread].'],
    ['rice', 'food & drink', 'small white grains cooked and eaten in a bowl', 'We eat a bowl of hot white [rice] for dinner.'],
    ['water', 'food & drink', 'a clear liquid with no color or taste that we drink', 'Drink plenty of clean [water] when you are thirsty.'],
  ],
  3: [
    ['sunny', 'weather', 'bright weather when the sun shines in a clear sky', 'Wear sunglasses because today is bright and [sunny].'],
    ['rainy', 'weather', 'wet weather when water drops fall from the clouds', 'Take an umbrella because it is [rainy] outside.'],
    ['windy', 'weather', 'breezy weather when the air blows strongly', 'Tree branches shake on a very [windy] day.'],
    ['cloudy', 'weather', 'gray weather when thick clouds cover the sky', 'We cannot see the sun on a dark [cloudy] day.'],
    ['school', 'place', 'a place where students go to learn with teachers', 'Children go to [school] every weekday to study.'],
    ['house', 'place', 'a building with rooms and a roof where a family lives', 'My family lives in a cozy [house] with a red roof.'],
    ['park', 'place', 'a public outdoor green space with grass, trees, and benches', 'Children play on the swings in the green [park].'],
    ['zoo', 'place', 'a place where visitors can see lions, giraffes, and monkeys', 'We visited the [zoo] to see wild animals.'],
    ['library', 'place', 'a quiet room or building full of books to borrow', 'Please whisper quietly while reading in the [library].'],
    ['kitchen', 'place', 'the room in a home where meals are cooked', 'Dad is cooking soup on the stove in the [kitchen].'],
    ['garden', 'place', 'an area beside a home for growing flowers and vegetables', 'Mom waters the roses in our front [garden].'],
    ['robot', 'toy', 'a mechanical toy that walks and moves automatically', 'Press the button to make the metal [robot] walk.'],
    ['bike', 'toy', 'a two-wheeled vehicle that you ride by pedaling', 'Wear a helmet when you ride your two-wheeled [bike].'],
    ['drum', 'toy', 'a round musical instrument that you beat with sticks', 'He hits the [drum] with two sticks to make a beat.'],
    ['tiger', 'animal', 'a large wild cat with orange fur and black stripes', 'A [tiger] has orange fur covered with black stripes.'],
    ['lion', 'animal', 'a large wild cat with a thick mane, called King of the Jungle', 'The roaring [lion] is called the King of the Jungle.'],
    ['monkey', 'animal', 'a playful animal with a long tail that climbs trees', 'A clever [monkey] swings from branch to branch.'],
    ['elephant', 'animal', 'the biggest land animal, with large ears and a long trunk', 'An [elephant] uses its long trunk to spray water.'],
    ['rabbit', 'animal', 'a soft animal with long ears that hops and eats carrots', 'A white [rabbit] with long ears hopped across the grass.'],
    ['horse', 'animal', 'a fast four-legged animal that people can ride on a saddle', 'The rider galloped fast on a brown [horse].'],
    ['bear', 'animal', 'a big heavy wild animal with thick fur that loves honey', 'A brown [bear] caught salmon in the forest stream.'],
    ['snake', 'animal', 'a long reptile with scales and no legs', 'A long [snake] has no legs and slides silently.'],
    ['frog', 'animal', 'a small green animal that jumps and lives near ponds', 'A green [frog] jumped onto a lily pad in the pond.'],
    ['sheep', 'animal', 'a farm animal with thick curly white wool', 'Warm wool sweaters come from a fluffy [sheep].'],
  ],
  4: [
    ['teacher', 'job', 'a person whose job is teaching students in a classroom', 'Our English [teacher] writes new words on the board.'],
    ['doctor', 'job', 'a medical professional who examines and cures sick patients', 'The [doctor] checked my throat and gave me medicine.'],
    ['nurse', 'job', 'a trained person who helps doctors care for patients', 'A caring [nurse] took my temperature at the clinic.'],
    ['farmer', 'job', 'a person who grows crops and raises animals in the countryside', 'The hardworking [farmer] harvests wheat in the fields.'],
    ['driver', 'job', 'a person whose job is steering a bus, taxi, or truck', 'The bus [driver] stopped safely at the school gate.'],
    ['worker', 'job', 'a person who builds or makes products in a factory', 'Each factory [worker] wears gloves and a safety hat.'],
    ['singer', 'job', 'a performer who sings songs into a microphone on stage', 'The famous [singer] performed a lovely song on stage.'],
    ['Monday', 'day of the week', 'the first day of the school week, right after Sunday', 'Classes start again on [Monday], right after Sunday.'],
    ['Tuesday', 'day of the week', 'the day of the week between Monday and Wednesday', 'Today is Monday, so tomorrow will be [Tuesday].'],
    ['Wednesday', 'day of the week', 'the middle day of the week, right after Tuesday', '[Wednesday] comes right between Tuesday and Thursday.'],
    ['Thursday', 'day of the week', 'the day of the week between Wednesday and Friday', '[Thursday] comes right after Wednesday and before Friday.'],
    ['Friday', 'day of the week', 'the fifth weekday, right before Saturday', '[Friday] is the last school day before the weekend.'],
    ['Saturday', 'day of the week', 'the first day of the weekend, right after Friday', 'We have no classes on [Saturday], the day after Friday.'],
    ['Sunday', 'day of the week', 'the last day of the weekend, right before Monday', 'Our family rests on [Sunday], the day before Monday.'],
    ['football', 'sport & game', 'a team sport where eleven players kick a ball into a net', 'Eleven players on each team kick the ball in [football].'],
    ['badminton', 'sport & game', 'a sport where players hit a shuttlecock over a net', 'Use a light racket and a shuttlecock to play [badminton].'],
    ['chess', 'sport & game', 'a quiet board game with kings, queens, rooks, and knights', 'Two players think carefully before moving pieces in [chess].'],
    ['tennis', 'sport & game', 'a sport where players hit a fuzzy ball over a low net', 'She served the yellow ball over the net in [tennis].'],
    ['run', 'action', 'to move very fast on your feet', 'Athletes [run] fast around the stadium track.'],
    ['swim', 'action', 'to move your body through water using arms and legs', 'Children learn to [swim] safely in the pool.'],
    ['read', 'action', 'to look at written words and understand their meaning', 'I like to [read] comic books before bedtime.'],
    ['write', 'action', 'to form letters and words on paper with a pen', 'Please [write] your full name at the top of the page.'],
    ['sing', 'action', 'to make musical notes and melodies with your voice', 'All the students stood up to [sing] a cheerful song.'],
    ['dance', 'action', 'to move your feet and body to the rhythm of music', 'They [dance] gracefully when the music plays.'],
    ['draw', 'action', 'to create a picture using pencils or markers', 'Can you [draw] a picture of your family?'],
    ['sleep', 'action', 'to rest in bed at night with your eyes closed', 'Go to bed early and [sleep] for eight hours.'],
  ],
  5: [
    ['big', 'adjective', 'large in size, the opposite of little', 'An elephant is very [big], while an ant is tiny.'],
    ['small', 'adjective', 'little in size, the opposite of huge', 'A mouse is so [small] that it can hide in a tiny hole.'],
    ['tall', 'adjective', 'having great height from bottom to top, like a giraffe', 'A giraffe has a long neck and is very [tall].'],
    ['happy', 'adjective', 'feeling glad, cheerful, and smiling', 'She smiled brightly because she felt so [happy].'],
    ['sad', 'adjective', 'feeling unhappy and sorrowful', 'He felt [sad] and cried when he lost his favorite puppy.'],
    ['fast', 'adjective', 'moving at high speed, like a cheetah or race car', 'A cheetah is a very [fast] runner.'],
    ['slow', 'adjective', 'moving at low speed, like a snail or tortoise', 'A snail crawls at a very [slow] pace.'],
    ['beautiful', 'adjective', 'very pretty and lovely to look at', 'The colorful rainbow across the sky looks [beautiful].'],
    ['strong', 'adjective', 'having great power in your muscles to lift heavy boxes', 'He is [strong] enough to carry the heavy box easily.'],
    ['kind', 'adjective', 'helpful, caring, and gentle toward other people', 'It was very [kind] of you to share your lunch.'],
    ['clever', 'adjective', 'quick at learning, thinking, and solving puzzles', 'The [clever] student solved the tricky puzzle quickly.'],
    ['hospital', 'place', 'a large medical building where sick or injured people are treated', 'An ambulance took the injured patient to the [hospital].'],
    ['market', 'place', 'a busy place with stalls selling fresh fruit and vegetables', 'Grandma buys fresh vegetables every morning at the [market].'],
    ['museum', 'place', 'a building where ancient objects and artworks are displayed', 'We saw dinosaur bones on display at the history [museum].'],
    ['cinema', 'place', 'a theater with a huge screen where audiences watch movies', 'We bought popcorn and watched a cartoon at the [cinema].'],
    ['village', 'place', 'a small peaceful group of homes in the countryside', 'My grandparents live in a quiet [village] near rice fields.'],
    ['city', 'place', 'a large busy town with tall buildings and wide streets', 'Millions of people live and work in the modern [city].'],
    ['headache', 'health', 'a painful feeling inside your head when you are unwell', 'Loud music gave him a bad [headache] inside his head.'],
    ['toothache', 'health', 'a sharp pain in a tooth, treated by a dentist', 'Eating too much candy gave him a [toothache], so he visited the dentist.'],
    ['fever', 'health', 'a high body temperature when someone is ill', 'Her forehead felt very hot because she had a high [fever].'],
    ['stomachache', 'health', 'a painful feeling in your tummy after eating bad food', 'Eating unripe fruit gave him a painful [stomachache] in his tummy.'],
    ['island', 'nature', 'a piece of land completely surrounded by sea or water', 'We took a boat across the sea to reach the tropical [island].'],
    ['mountain', 'nature', 'a very high rocky peak rising toward the clouds', 'Snow covers the top of the highest [mountain].'],
    ['river', 'nature', 'a long natural stream of fresh water flowing to the sea', 'Boats sailed along the wide [river] toward the ocean.'],
    ['forest', 'nature', 'a large wild area thickly covered with tall trees', 'Many deer and owls live deep inside the green [forest].'],
  ],
};

/** Toàn bộ từ vựng có `grade` nhỏ hơn hoặc bằng lớp được chọn. */
export function vocabularyUpTo(grade: Grade): VocabularyWord[] {
  return GRADES.filter((g) => g <= grade).flatMap((g) =>
    BY_GRADE[g].map(([en, category, clue, sentence]) => ({ en, category, clue, sentence, grade: g })),
  );
}

/** Các nhóm từ cùng vần (dự phòng khi không gọi được Datamuse API). */
export const RHYME_SETS: ReadonlyArray<readonly string[]> = [
  ['cat', 'hat', 'bat', 'rat', 'mat'], ['dog', 'frog', 'log', 'fog'], ['sun', 'run', 'fun', 'bun'],
  ['cake', 'lake', 'snake', 'make'], ['ball', 'tall', 'wall', 'small'], ['tree', 'bee', 'see', 'three'],
  ['star', 'car', 'far', 'jar'], ['book', 'look', 'cook', 'hook'], ['ring', 'king', 'sing', 'wing'],
  ['rain', 'train', 'chain', 'brain'], ['night', 'light', 'right', 'bright'], ['boat', 'coat', 'goat'],
  ['mouse', 'house'], ['pen', 'ten', 'hen', 'men'], ['box', 'fox', 'socks'], ['bed', 'red', 'head'],
];

export interface TriviaQuestion {
  question: string;
  correct: string;
  incorrect: readonly string[];
}

/** Câu đố vui dự phòng khi không gọi được Open Trivia DB. */
export const FALLBACK_TRIVIA: readonly TriviaQuestion[] = [
  { question: 'How many legs does a spider have?', correct: '8', incorrect: ['6', '10', '4'] },
  { question: 'What color is the sky on a clear day?', correct: 'Blue', incorrect: ['Green', 'Red', 'Yellow'] },
  { question: 'Which animal is called the "King of the Jungle"?', correct: 'Lion', incorrect: ['Tiger', 'Elephant', 'Monkey'] },
  { question: 'How many days are there in a week?', correct: 'Seven', incorrect: ['Five', 'Six', 'Eight'] },
  { question: 'What do bees make?', correct: 'Honey', incorrect: ['Milk', 'Bread', 'Juice'] },
  { question: 'Which planet do we live on?', correct: 'Earth', incorrect: ['Mars', 'Venus', 'Jupiter'] },
  { question: 'What is frozen water called?', correct: 'Ice', incorrect: ['Steam', 'Sand', 'Glass'] },
  { question: 'Which of these animals can fly?', correct: 'Bird', incorrect: ['Fish', 'Cat', 'Dog'] },
  { question: 'How many months are there in a year?', correct: 'Twelve', incorrect: ['Ten', 'Eleven', 'Nine'] },
  { question: 'Which fruit is long and yellow?', correct: 'Banana', incorrect: ['Apple', 'Grape', 'Cherry'] },
  { question: 'What is the opposite of "hot"?', correct: 'Cold', incorrect: ['Warm', 'Big', 'Fast'] },
  { question: 'Where do fish live?', correct: 'In water', incorrect: ['In trees', 'In the sky', 'In the desert'] },
  { question: 'Which season is the coldest?', correct: 'Winter', incorrect: ['Summer', 'Spring', 'Autumn'] },
  { question: 'What do we use to see?', correct: 'Eyes', incorrect: ['Ears', 'Nose', 'Hands'] },
  { question: 'Which animal says "moo"?', correct: 'Cow', incorrect: ['Duck', 'Sheep', 'Pig'] },
];
