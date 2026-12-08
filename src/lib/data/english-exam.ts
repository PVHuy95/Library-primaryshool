/**
 * Dữ liệu đề kiểm tra định kì môn Tiếng Anh (100% tiếng Anh) theo lớp và học kì:
 * - Phân bổ nhóm từ vựng theo học kì 1 & 2.
 * - Câu giao tiếp & ngữ pháp trọng tâm từng học kì.
 * - Bài đọc hiểu ngắn kèm câu hỏi trắc nghiệm.
 */
import type { Grade, Semester } from '../types';
import type { WordCategory } from './english';

/** Nhóm từ vựng trọng tâm của từng học kì theo chương trình Tiếng Anh tiểu học. */
export const ENGLISH_SEMESTER_CATEGORIES: Record<Grade, Record<Semester, readonly WordCategory[]>> = {
  1: {
    1: ['color', 'number', 'school item'],
    2: ['animal', 'family member', 'toy', 'food & drink'],
  },
  2: {
    1: ['number', 'school item', 'family member', 'color'],
    2: ['body part', 'food & drink', 'animal', 'toy'],
  },
  3: {
    1: ['school item', 'family member', 'body part', 'toy', 'color'],
    2: ['weather', 'place', 'animal', 'food & drink'],
  },
  4: {
    1: ['day of the week', 'sport & game', 'action', 'place'],
    2: ['job', 'animal', 'weather', 'food & drink', 'action'],
  },
  5: {
    1: ['place', 'nature', 'sport & game', 'action'],
    2: ['adjective', 'health', 'place', 'nature', 'job'],
  },
};

/** [câu hỏi giao tiếp/ngữ pháp, đáp án đúng, phương án sai 1, sai 2, sai 3]. */
export type EnglishChoiceItem = readonly [string, string, string, string, string];

/** Câu hỏi giao tiếp & mẫu câu ngữ pháp trọng tâm theo từng lớp và học kì. */
export const ENGLISH_GRAMMAR_BANK: Record<Grade, Record<Semester, readonly EnglishChoiceItem[]>> = {
  1: {
    1: [
      ['"Hello! I am Linh." — "________"', 'Hi, Linh! I am Nam.', 'It is a pen.', 'Three books.', 'Red and blue.'],
      ['What is this? — ________ a school bag.', 'It is', 'I am', 'They are', 'She is'],
      ['What color is your pen? — It is ________.', 'blue', 'five', 'book', 'desk'],
      ['How many books? — ________ books.', 'Four', 'Red', 'Pen', 'Bag'],
      ['Goodbye, teacher! — ________!', 'Goodbye', 'One pen', 'Blue sky', 'My desk'],
    ],
    2: [
      ['Who is this? — This is my ________.', 'mother', 'apple', 'yellow', 'three'],
      ['Do you like milk? — Yes, I ________.', 'do', 'am', 'is', 'have'],
      ['I ________ a round red ball.', 'have', 'am', 'is', 'can'],
      ['Look at the duck! ________ says "quack".', 'It', 'I', 'You', 'We'],
      ['Would you like some cake? — ________, please.', 'Yes', 'Blue', 'Cat', 'Four'],
    ],
  },
  2: {
    1: [
      ['How old are you? — I ________ seven years old.', 'am', 'is', 'are', 'have'],
      ['Is this your pencil? — Yes, ________ is.', 'it', 'he', 'she', 'I'],
      ['Who is he? — He is my ________.', 'grandpa', 'sister', 'mother', 'grandma'],
      ['How many crayons are there? — There ________ eight crayons.', 'are', 'is', 'am', 'has'],
      ['________ your book, please!', 'Open', 'Nine', 'Ruler', 'Eraser'],
    ],
    2: [
      ['Touch your ________! You smell flowers with it.', 'nose', 'ear', 'foot', 'hand'],
      ['What food do you like? — I like ________.', 'bread and milk', 'red and pink', 'desk and pen', 'six and ten'],
      ['How many hands do you have? — I have ________ hands.', 'two', 'one', 'five', 'ten'],
      ['Would you like a banana? — No, ________ you.', 'thank', 'please', 'hello', 'sorry'],
      ['There ________ some clean water in the bottle.', 'is', 'are', 'am', 'have'],
    ],
  },
  3: {
    1: [
      ['May I come in, teacher? — Yes, you ________.', 'can', 'are', 'do', 'have'],
      ['What is ________ name? — Her name is Mai.', 'her', 'his', 'my', 'your'],
      ['Do you have a robot? — No, I ________.', 'do not', 'am not', 'is not', 'cannot'],
      ['That is our school ________. We read books quietly there.', 'library', 'kitchen', 'crayon', 'eraser'],
      ['What color ________ your new notebooks?', 'are', 'is', 'am', 'do'],
    ],
    2: [
      ['What is the weather like today? — It is ________ and bright.', 'sunny', 'library', 'rabbit', 'kitchen'],
      ['Where is Dad? — He is cooking dinner in the ________.', 'kitchen', 'zoo', 'park', 'library'],
      ['How many ________ are there at the zoo?', 'tigers', 'tiger', 'a tiger', 'one tiger'],
      ['Look! The monkey ________ climbing up the tree.', 'is', 'are', 'am', 'do'],
      ['What animals do you like? — I like ________ because they have long ears.', 'rabbits', 'snakes', 'frogs', 'ducks'],
    ],
  },
  4: {
    1: [
      ['What day is it today? — It is ________.', 'Wednesday', 'badminton', 'library', 'sunny'],
      ['Can you play badminton? — Yes, I ________.', 'can', 'do', 'am', 'are'],
      ['When do you have English? — I have it ________ Mondays and Thursdays.', 'on', 'in', 'at', 'to'],
      ['What do you like doing in your free time? — I like ________ comic books.', 'reading', 'read', 'reads', 'to reading'],
      ['________ can swim very fast in the pool.', 'She', 'Her', 'Hers', 'My'],
    ],
    2: [
      ['What does your father do? — He is a ________. He works on a farm.', 'farmer', 'singer', 'driver', 'nurse'],
      ['Where does a doctor work? — A doctor works in a ________.', 'hospital', 'library', 'zoo', 'park'],
      ['Why do you want to go to the bookshop? — ________ I want to buy some crayons.', 'Because', 'But', 'And', 'Or'],
      ['What time do you go to sleep? — At nine o’clock ________ night.', 'at', 'on', 'in', 'for'],
      ['My sister ________ songs beautifully on stage.', 'sings', 'sing', 'singing', 'to sing'],
    ],
  },
  5: {
    1: [
      ['Where did you go last summer? — I ________ to a beautiful island.', 'went', 'go', 'goes', 'going'],
      ['How often do you play chess? — ________ a week.', 'Twice', 'Two', 'Second', 'Too'],
      ['What is your village like? — It is very quiet and ________.', 'peaceful', 'cinema', 'mountain', 'headache'],
      ['Did they visit the history museum yesterday? — Yes, they ________.', 'did', 'do', 'were', 'had'],
      ['We took a boat trip along the wide ________.', 'river', 'mountain', 'forest', 'museum'],
    ],
    2: [
      ['What is the matter with you? — I have a bad ________.', 'toothache', 'dentist', 'hospital', 'clever'],
      ['You have a high fever. You ________ take a rest in bed.', 'should', 'would', 'did', 'were'],
      ['An elephant is much ________ than a rabbit.', 'bigger', 'big', 'biggest', 'more big'],
      ['How can we get to the cinema? — Turn right ________ the corner.', 'at', 'on', 'in', 'of'],
      ['Why shouldn’t he eat too much candy? — Because he may get a ________.', 'toothache', 'village', 'holiday', 'mountain'],
    ],
  },
};

export interface EnglishPassage {
  grade: Grade;
  semester: Semester;
  title: string;
  text: string;
  questions: readonly EnglishChoiceItem[];
}

export const ENGLISH_PASSAGES: readonly EnglishPassage[] = [
  // ----------------------------- Grade 1 -----------------------------
  {
    grade: 1,
    semester: 1,
    title: 'My School Bag',
    text: 'Hello! I am Ben. Look at my school bag. It is blue. I have two pens and three books in my bag.',
    questions: [
      ['What color is Ben’s school bag?', 'Blue', 'Red', 'Yellow', 'Green'],
      ['How many pens does Ben have?', 'Two', 'One', 'Three', 'Five'],
      ['How many books are in the bag?', 'Three', 'Four', 'Two', 'Five'],
    ],
  },
  {
    grade: 1,
    semester: 1,
    title: 'In the Classroom',
    text: 'Hi! My name is Hoa. This is my brown desk. Look! I have one pink book and four yellow pens.',
    questions: [
      ['What color is Hoa’s book?', 'Pink', 'Blue', 'Black', 'White'],
      ['How many yellow pens does Hoa have?', 'Four', 'Two', 'Three', 'Five'],
      ['What is brown?', 'Her desk', 'Her bag', 'Her pen', 'Her book'],
    ],
  },
  {
    grade: 1,
    semester: 2,
    title: 'Pets at Home',
    text: 'I am Mai. This is my family. My father has a brown dog. My sister has a white cat. I love my pets!',
    questions: [
      ['What pet does Mai’s father have?', 'A brown dog', 'A white cat', 'A yellow duck', 'A red fish'],
      ['What color is the cat?', 'White', 'Black', 'Pink', 'Green'],
      ['Who has the white cat?', 'Mai’s sister', 'Mai’s brother', 'Mai’s mother', 'Mai’s father'],
    ],
  },
  {
    grade: 1,
    semester: 2,
    title: 'My Toys',
    text: 'Hello! I am Minh. I have three toys. This is my red car. That is my blue ball, and I have a green kite.',
    questions: [
      ['How many toys does Minh have?', 'Three', 'Two', 'Four', 'Five'],
      ['What color is Minh’s car?', 'Red', 'Blue', 'Green', 'Yellow'],
      ['Which toy is green?', 'The kite', 'The ball', 'The doll', 'The car'],
    ],
  },

  // ----------------------------- Grade 2 -----------------------------
  {
    grade: 2,
    semester: 1,
    title: 'Grandpa’s Gift',
    text: 'I am Lan, and I am seven years old. Today is my birthday. My grandpa gives me a new school bag. Inside the bag, there are six crayons, two pencils, and one white eraser.',
    questions: [
      ['How old is Lan?', 'Seven', 'Six', 'Eight', 'Nine'],
      ['Who gives Lan a new school bag?', 'Her grandpa', 'Her grandma', 'Her brother', 'Her sister'],
      ['How many crayons are inside the bag?', 'Six', 'Two', 'Eight', 'Ten'],
    ],
  },
  {
    grade: 2,
    semester: 1,
    title: 'Tom’s Desk',
    text: 'My name is Tom. Look at my clean desk. There are nine storybooks on the desk. I also have one long ruler and ten colored crayons.',
    questions: [
      ['How many storybooks are on Tom’s desk?', 'Nine', 'Seven', 'Eight', 'Ten'],
      ['How many rulers does Tom have?', 'One', 'Two', 'Six', 'Ten'],
      ['What does Tom have ten of?', 'Colored crayons', 'Erasers', 'School bags', 'Desks'],
    ],
  },
  {
    grade: 2,
    semester: 2,
    title: 'Breakfast Time',
    text: 'Every morning, Anna has breakfast with her family. Anna eats bread and one egg. She drinks a glass of warm milk. Her brother likes sweet bananas and clean water.',
    questions: [
      ['What does Anna eat for breakfast?', 'Bread and one egg', 'Rice and fish', 'Cake and apples', 'Mangoes and bread'],
      ['What does Anna drink?', 'Warm milk', 'Orange juice', 'Tea', 'Cold water'],
      ['Which fruit does her brother like?', 'Bananas', 'Apples', 'Oranges', 'Mangoes'],
    ],
  },
  {
    grade: 2,
    semester: 2,
    title: 'My Cute Puppy',
    text: 'I have a small brown dog. It has two long ears, two bright black eyes, and a short tail. Every afternoon, it runs after a yellow ball in the yard.',
    questions: [
      ['What color is the dog?', 'Brown', 'White', 'Black', 'Yellow'],
      ['What are long on the dog?', 'Its two ears', 'Its tail', 'Its nose', 'Its hair'],
      ['What color is the ball?', 'Yellow', 'Blue', 'Red', 'Pink'],
    ],
  },

  // ----------------------------- Grade 3 -----------------------------
  {
    grade: 3,
    semester: 1,
    title: 'Our School Library',
    text: 'My name is Phong. My school has a big and quiet library. I go there with my friend Nam after class. Nam likes books about robots, and I like picture books about animals.',
    questions: [
      ['What is Phong’s school library like?', 'Big and quiet', 'Small and noisy', 'Old and dark', 'Cold and windy'],
      ['Who goes to the library with Phong?', 'His friend Nam', 'His sister', 'His grandma', 'His father'],
      ['What kind of books does Nam like?', 'Books about robots', 'Books about food', 'Books about weather', 'Books about toys'],
    ],
  },
  {
    grade: 3,
    semester: 1,
    title: 'Toy Collection',
    text: 'Lucy and her brother Alex are in their room. Lucy has two dolls and a pink kite. Alex has a silver robot, a blue bike, and a small drum.',
    questions: [
      ['Where are Lucy and Alex?', 'In their room', 'In the kitchen', 'At the zoo', 'In the park'],
      ['What color is Lucy’s kite?', 'Pink', 'Blue', 'Yellow', 'Green'],
      ['Which toys belong to Alex?', 'A robot, a bike, and a drum', 'Two dolls and a kite', 'Three balls and a car', 'A kite and a doll'],
    ],
  },
  {
    grade: 3,
    semester: 2,
    title: 'A Sunny Day at the Zoo',
    text: 'Today is Sunday. The weather is sunny and warm. Linh goes to the zoo with her parents. They see two big elephants spraying water and three clever monkeys eating bananas.',
    questions: [
      ['What is the weather like today?', 'Sunny and warm', 'Rainy and cold', 'Cloudy and windy', 'Stormy and wet'],
      ['How many elephants do they see?', 'Two', 'Three', 'Four', 'Five'],
      ['What are the monkeys doing?', 'Eating bananas', 'Spraying water', 'Sleeping under a tree', 'Swimming in a pond'],
    ],
  },
  {
    grade: 3,
    semester: 2,
    title: 'Helping at Home',
    text: 'It is rainy outside today, so my family stays at home. My mother is cooking hot soup in the kitchen. My father is reading a book, and my sister is feeding our white rabbit.',
    questions: [
      ['Why does the family stay at home?', 'Because it is rainy outside', 'Because it is sunny', 'Because it is Monday', 'Because they are tired'],
      ['Where is the mother cooking soup?', 'In the kitchen', 'In the garden', 'In the library', 'In the park'],
      ['What pet is the sister feeding?', 'A white rabbit', 'A green frog', 'A brown horse', 'A yellow duck'],
    ],
  },

  // ----------------------------- Grade 4 -----------------------------
  {
    grade: 4,
    semester: 1,
    title: 'Busy Weekdays',
    text: 'Hello, I am Quan. I go to school from Monday to Friday. On Tuesdays and Thursdays, I play badminton with my classmates after school. On Saturdays, I swim at the sports club with my brother.',
    questions: [
      ['How many days a week does Quan go to school?', 'Five days', 'Six days', 'Seven days', 'Four days'],
      ['When does Quan play badminton?', 'On Tuesdays and Thursdays', 'On Mondays and Fridays', 'On Saturdays and Sundays', 'Only on Wednesdays'],
      ['What does Quan do on Saturdays?', 'He swims at the sports club', 'He plays chess at home', 'He draws pictures in class', 'He rides his bike to the zoo'],
    ],
  },
  {
    grade: 4,
    semester: 1,
    title: 'School Club Day',
    text: 'Every Friday afternoon, students join fun clubs at school. Emma can sing and dance well, so she is in the Music Club. Her best friend Jack cannot dance, but he plays chess very well in the Chess Club.',
    questions: [
      ['When do the students join clubs at school?', 'Every Friday afternoon', 'Every Monday morning', 'Every Sunday evening', 'Every Wednesday noon'],
      ['Why is Emma in the Music Club?', 'Because she can sing and dance well', 'Because she likes playing football', 'Because she wants to draw', 'Because she can swim fast'],
      ['Which game does Jack play well?', 'Chess', 'Tennis', 'Badminton', 'Football'],
    ],
  },
  {
    grade: 4,
    semester: 2,
    title: 'Jobs in My Family',
    text: 'My name is Hoa. There are four people in my family. My father is a bus driver, and he gets up early every day. My mother is a nurse at a big clinic. My uncle is a farmer in the countryside; he grows rice and mango trees.',
    questions: [
      ['What is Hoa’s father’s job?', 'A bus driver', 'A factory worker', 'A doctor', 'A teacher'],
      ['Where does Hoa’s mother work?', 'At a big clinic', 'At a primary school', 'On a farm', 'In a library'],
      ['What does Hoa’s uncle grow?', 'Rice and mango trees', 'Roses and apples', 'Bananas and oranges', 'Tea and carrots'],
    ],
  },
  {
    grade: 4,
    semester: 2,
    title: 'Sunday Picnic',
    text: 'On Sunday morning, the weather is cool and windy. Mr. Long, an English teacher, takes his children to the green park. They fly a colorful kite, eat bread and oranges, and drink fresh water.',
    questions: [
      ['What does Mr. Long do?', 'He is an English teacher', 'He is a doctor', 'He is a singer', 'He is a driver'],
      ['Where do they go on Sunday morning?', 'To the green park', 'To the school library', 'To the hospital', 'To the zoo'],
      ['What do they eat at the park?', 'Bread and oranges', 'Rice and fish', 'Cake and bananas', 'Eggs and milk'],
    ],
  },

  // ----------------------------- Grade 5 -----------------------------
  {
    grade: 5,
    semester: 1,
    title: 'A Summer Trip to an Island',
    text: 'Last summer holiday, Minh and his family visited Phu Quoc Island. In the morning, they swam in the clear blue sea and walked along the beach. In the afternoon, they took a boat along a quiet river near a green forest. Minh took many beautiful photos.',
    questions: [
      ['Where did Minh’s family go last summer holiday?', 'To Phu Quoc Island', 'To a high snowy mountain', 'To a history museum', 'To a city cinema'],
      ['What did they do in the morning?', 'Swam in the sea and walked on the beach', 'Played chess in the hotel', 'Watched a movie at the cinema', 'Climbed a rocky mountain'],
      ['Where did they take a boat in the afternoon?', 'Along a quiet river near a green forest', 'Across a busy city street', 'Inside a water park', 'Around a small pond at school'],
    ],
  },
  {
    grade: 5,
    semester: 1,
    title: 'Life in My Grandparents’ Village',
    text: 'My grandparents live in a peaceful village near a high mountain. Every weekend, my parents and I travel from the busy city to visit them. Early in the morning, Grandma walks to the village market to buy fresh fruit, and Grandpa goes fishing by the river.',
    questions: [
      ['Where do the writer’s grandparents live?', 'In a peaceful village near a mountain', 'In a tall building in the city', 'On a small tropical island', 'Next to a big cinema'],
      ['When does the family visit the grandparents?', 'Every weekend', 'Only once a year', 'Every Tuesday morning', 'Every Wednesday night'],
      ['Why does Grandma walk to the market?', 'To buy fresh fruit', 'To watch a cartoon', 'To see a doctor', 'To borrow library books'],
    ],
  },
  {
    grade: 5,
    semester: 2,
    title: 'Staying Healthy',
    text: 'Yesterday, Peter could not go to school because he had a bad toothache. His mother took him to the dentist at the hospital. The kind dentist checked his teeth and said, "You should brush your teeth after meals and shouldn’t eat too much candy at night." Today Peter feels much better.',
    questions: [
      ['Why couldn’t Peter go to school yesterday?', 'Because he had a bad toothache', 'Because he had a stomachache', 'Because it was Saturday', 'Because it was rainy'],
      ['Who took Peter to the hospital?', 'His mother', 'His father', 'His teacher', 'His grandpa'],
      ['What advice did the dentist give Peter?', 'Brush teeth after meals and avoid eating too much candy', 'Drink cold water and stay up late', 'Eat more chocolate every night', 'Run fast in the rain'],
    ],
  },
  {
    grade: 5,
    semester: 2,
    title: 'A Visit to the History Museum',
    text: 'Last Saturday, Class 5A visited the city history museum with their teacher. The museum is much bigger than their school library. Inside, the clever guide showed them ancient bowls, old maps, and huge dinosaur bones. Everyone was happy and learned many new things.',
    questions: [
      ['Where did Class 5A go last Saturday?', 'To the city history museum', 'To the village market', 'To a mountain forest', 'To a sports stadium'],
      ['How does the museum compare to their school library?', 'It is much bigger', 'It is much smaller', 'It is slower', 'It is sadder'],
      ['What did the guide show the students?', 'Ancient bowls, old maps, and dinosaur bones', 'Live lions, tigers, and monkeys', 'New robots, kites, and bikes', 'Fresh bread, mangoes, and milk'],
    ],
  },
];
